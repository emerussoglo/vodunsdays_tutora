import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Article, MediaItem, PageRoute, PressDocument, ProgramItem } from '../types/content';
import { FR_TEXT, SiteDictionary } from '../data/i18n';
import {
  SEED_ARTICLES,
  SEED_MEDIA_ITEMS,
  SEED_PRESS_DOCS,
  SEED_PROGRAM_ITEMS,
} from '../data/seedData';

const VALID_PAGES: PageRoute[] = [
  'home',
  'about',
  'culture',
  'program',
  'activities',
  'practical',
  'news',
  'gallery',
  'editions',
  'press',
  'contact',
  'search',
];

function getInitialPageFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0] as PageRoute;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

interface AppContextValue {
  t: SiteDictionary;
  currentPage: PageRoute;
  navigate: (page: PageRoute, options?: { articleId?: string; query?: string }) => void;
  selectedArticleId: string | null;
  setSelectedArticleId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  articles: Article[];
  programItems: ProgramItem[];
  mediaItems: MediaItem[];
  pressDocs: PressDocument[];
  savedProgramIds: string[];
  toggleSavedProgram: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPageFromHash);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [savedProgramIds, setSavedProgramIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('vodun_days_itinerary_2027');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.lang = 'fr';
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (page: PageRoute, options?: { articleId?: string; query?: string }) => {
      if (options?.articleId !== undefined) {
        setSelectedArticleId(options.articleId);
      } else if (page !== 'news') {
        setSelectedArticleId(null);
      }
      if (options?.query !== undefined) {
        setSearchQuery(options.query);
      }
      setCurrentPage(page);
      window.location.hash = page === 'home' ? '' : `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const toggleSavedProgram = useCallback((id: string) => {
    setSavedProgramIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('vodun_days_itinerary_2027', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value: AppContextValue = {
    t: FR_TEXT,
    currentPage,
    navigate,
    selectedArticleId,
    setSelectedArticleId,
    searchQuery,
    setSearchQuery,
    articles: SEED_ARTICLES,
    programItems: SEED_PROGRAM_ITEMS,
    mediaItems: SEED_MEDIA_ITEMS,
    pressDocs: SEED_PRESS_DOCS,
    savedProgramIds,
    toggleSavedProgram,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
