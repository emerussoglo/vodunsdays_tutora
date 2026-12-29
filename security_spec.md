# Security Specification — Vodun Days CMS & Public Portal

## 1. Data Invariants
1. **Admin RBAC**: Only verified administrators (present in `/admins/{uid}` OR bootstrapped admin email `stoicisme69@gmail.com` with `email_verified == true`) can create, update, or delete CMS content (`articles`, `programItems`, `mediaItems`, `pressDocs`), manage `/admins`, or read/manage `/contactMessages`.
2. **Public Publication Boundary**: Unauthenticated visitors and non-admin users may only read `articles` with `status in ['published', 'provisional']`, and `programItems`, `mediaItems`, `pressDocs` with `status == 'published'`. Draft items are strictly inaccessible to non-admins.
3. **PII Isolation (`contactMessages`)**: Visitor contact messages contain PII (`name`, `email`, `message`). Public users may ONLY `create` a message with `status == 'nouveau'`, bounded lengths, valid email regex, and server timestamp (`createdAt == request.time`). Reading, listing, updating, or deleting `contactMessages` is strictly restricted to verified admins.
4. **Immutable Audit Fields & Server Timestamps**: `createdAt` and `authorId` cannot be altered after creation. `createdAt == request.time` on create; `updatedAt == request.time` on update.
5. **Strict Schema Enforcement**: Every write enforces `keys().hasAll(...)` and `keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, `isValidId()` on single-doc paths, and strict `.size()` caps on every string field.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unverified Email Spoofing**: Admin email `stoicisme69@gmail.com` with `email_verified: false` attempts to write `/articles/a1`.
2. **Non-Admin CMS Write**: Regular authenticated user attempts to create `/programItems/p1`.
3. **Shadow Field Injection on Article Create**: Admin creates `/articles/a2` with extra field `isOfficialOverride: true`.
4. **Author Spoofing**: Admin creates `/articles/a3` with `authorId: "other-uid"`.
5. **Client Timestamp Forgery**: Admin creates `/mediaItems/m1` with a client-supplied `createdAt` instead of `request.time`.
6. **Oversized String / Denial of Wallet**: Visitor submits `/contactMessages/c1` with a 50,000-character `message`.
7. **ID Poisoning**: Admin attempts to create `/pressDocs/bad$id!@#` with invalid characters in document ID.
8. **PII Leakage on Contact Messages**: Regular signed-in user attempts `get` or `list` on `/contactMessages`.
9. **Draft Scraping**: Unauthenticated visitor attempts `get` or `list` on `/articles` where `status == 'draft'`.
10. **Status Manipulation on Contact Create**: Public user creates `/contactMessages/c2` with `status: 'traite'` instead of `'nouveau'`.
11. **Self-Assigned Admin Escalation**: Regular user attempts to create `/admins/{theirUid}` with `role: 'admin'`.
12. **Immutable Field Tampering**: Admin attempts to update `/articles/a1` while changing `createdAt` or `authorId`.
