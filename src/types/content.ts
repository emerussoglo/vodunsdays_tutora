export type PageRoute =
  | 'home'
  | 'about'
  | 'culture'
  | 'program'
  | 'activities'
  | 'practical'
  | 'news'
  | 'gallery'
  | 'editions'
  | 'press'
  | 'contact'
  | 'search';

export type ArticleCategory = 'annonce' | 'article' | 'communique';
export type ArticleStatus = 'published' | 'provisional';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  category: ArticleCategory;
  publishedDate: string;
  imageUrl: string;
  author: string;
  status: ArticleStatus;
}

export type ProgramCategory =
  | 'ceremonie'
  | 'arene'
  | 'concert'
  | 'danse'
  | 'couvent'
  | 'village';

export type ProgramZone = 'places' | 'couvents' | 'arene' | 'village';
export type DayPeriod = 'matin' | 'apres-midi' | 'soiree' | 'journee';

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  category: ProgramCategory;
  zone: ProgramZone;
  period: DayPeriod;
  dayLabel: string;
  dayFullLabel: string;
  dayNumber: number;
  timeSlot: string;
  location: string;
  imageUrl: string;
  featured: boolean;
  vipPrice?: string;
  accessNote?: string;
}

export type MediaType = 'photo' | 'video';
export type MediaCategory = 'ceremonies' | 'artistes' | 'danses' | 'ouidah';

export interface MediaItem {
  id: string;
  title: string;
  caption: string;
  mediaType: MediaType;
  category: MediaCategory;
  editionYear: string;
  url: string;
  thumbnailUrl: string;
  duration: string;
  credit: string;
}

export type PressDocType = 'programme' | 'communique' | 'dossier' | 'kit_photo' | 'accreditation';

export interface PressDocument {
  id: string;
  title: string;
  summary: string;
  docType: PressDocType;
  fileFormat: string;
  fileSize: string;
  publishedDate: string;
  downloadUrl: string;
  official?: boolean;
}

export type ContactCategory = 'visiteur' | 'presse' | 'partenaire' | 'autre';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  category: ContactCategory;
  message: string;
  status: 'nouveau' | 'traite';
  createdAt?: unknown;
}

export interface EditionArchive {
  year: string;
  eraLabel: string;
  theme: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
  conferences: string[];
  artists: string[];
  imageUrl: string;
  galleryImages: string[];
  note: string;
}

export interface ArtistShowcase {
  id: string;
  name: string;
  role: string;
  edition: string;
  imageUrl: string;
  caption: string;
}

export const FIELD_LIMITS = {
  contact: {
    nameMin: 2,
    nameMax: 120,
    emailMin: 5,
    emailMax: 180,
    emailPattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
    subjectMin: 3,
    subjectMax: 160,
    messageMin: 10,
    messageMax: 3000,
  },
} as const;
