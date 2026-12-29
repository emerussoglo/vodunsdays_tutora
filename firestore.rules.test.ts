/**
 * Phase 0 Security TDD Specification for Vodun Days Firestore Rules.
 * Verifies the "Dirty Dozen" attack payloads against security_spec.md invariants.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unverified Email Spoofing',
    collection: 'articles/a1',
    operation: 'create',
    auth: { uid: 'spoof1', email: 'stoicisme69@gmail.com', email_verified: false },
    payload: { title: 'Spoofed', status: 'published' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-Admin CMS Write',
    collection: 'programItems/p1',
    operation: 'create',
    auth: { uid: 'visitor1', email: 'visitor@example.com', email_verified: true },
    payload: { title: 'Unauthorized Activity', status: 'published' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow Field Injection on Article Create',
    collection: 'articles/a2',
    operation: 'create',
    auth: { uid: 'admin1', email: 'stoicisme69@gmail.com', email_verified: true },
    payload: { title: 'Valid Title', isOfficialOverride: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Author Spoofing',
    collection: 'articles/a3',
    operation: 'create',
    auth: { uid: 'admin1', email: 'stoicisme69@gmail.com', email_verified: true },
    payload: { title: 'Valid Title', authorId: 'other-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Client Timestamp Forgery',
    collection: 'mediaItems/m1',
    operation: 'create',
    auth: { uid: 'admin1', email: 'stoicisme69@gmail.com', email_verified: true },
    payload: { title: 'Forged Timestamp', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Oversized String / Denial of Wallet',
    collection: 'contactMessages/c1',
    operation: 'create',
    auth: null,
    payload: {
      name: 'Spammer',
      email: 'spam@example.com',
      subject: 'Huge',
      category: 'visiteur',
      message: 'x'.repeat(50000),
      status: 'nouveau',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'ID Poisoning',
    collection: 'pressDocs/bad$id!@#',
    operation: 'create',
    auth: { uid: 'admin1', email: 'stoicisme69@gmail.com', email_verified: true },
    payload: { title: 'Poisoned ID' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'PII Leakage on Contact Messages',
    collection: 'contactMessages',
    operation: 'list',
    auth: { uid: 'visitor1', email: 'visitor@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Draft Scraping',
    collection: 'articles/draft1',
    operation: 'get',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Status Manipulation on Contact Create',
    collection: 'contactMessages/c2',
    operation: 'create',
    auth: null,
    payload: {
      name: 'Alice',
      email: 'alice@example.com',
      subject: 'Question',
      category: 'visiteur',
      message: 'Bonjour, je souhaite manipuler le statut.',
      status: 'traite',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Self-Assigned Admin Escalation',
    collection: 'admins/visitor1',
    operation: 'create',
    auth: { uid: 'visitor1', email: 'visitor@example.com', email_verified: true },
    payload: { uid: 'visitor1', email: 'visitor@example.com', displayName: 'Hacker', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Immutable Field Tampering',
    collection: 'articles/a1',
    operation: 'update',
    auth: { uid: 'admin1', email: 'stoicisme69@gmail.com', email_verified: true },
    payload: { authorId: 'changed-uid' },
    expected: 'PERMISSION_DENIED',
  },
];
