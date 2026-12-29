import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/seedData';
import { PageRoute } from '../types/content';

type MobileGroup = 'apropos' | 'programme' | 'media' | 'infos' | null;

export const Navbar: React.FC = () => {
  const { t, currentPage, navigate } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<MobileGroup>(null);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<'apropos' | 'infos' | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
    setOpenDesktopMenu(null);
    navigate(page);
  };

  const toggleMobileGroup = (group: Exclude<MobileGroup, null>) => {
    setOpenMobileGroup((prev) => (prev === group ? null : group));
  };

  const isAboutActive = currentPage === 'about' || currentPage === 'culture';
  const isInfosActive =
    currentPage === 'practical' ||
    currentPage === 'news' ||
    currentPage === 'press' ||
    currentPage === 'search';

  const mobileGroups: {
    id: Exclude<MobileGroup, null>;
    label: string;
    items: { route: PageRoute; label: string }[];
  }[] = [
    {
      id: 'apropos',
      label: 'À PROPOS',
      items: [
        { route: 'about', label: 'Présentation' },
        { route: 'culture', label: 'Culture Vodun' },
      ],
    },
    {
      id: 'programme',
      label: 'PROGRAMME',
      items: [
        { route: 'program', label: 'Programme 2027' },
        { route: 'activities', label: 'Activités & scènes' },
      ],
    },
    {
      id: 'media',
      label: 'MÉDIA',
      items: [
        { route: 'gallery', label: 'Galerie photo' },
        { route: 'editions', label: 'Éditions passées' },
        { route: 'news', label: 'Actualités' },
      ],
    },
    {
      id: 'infos',
      label: 'INFOS',
      items: [
        { route: 'practical', label: 'Infos pratiques' },
        { route: 'press', label: 'Espace presse' },
        { route: 'search', label: 'Recherche' },
      ],
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#0A2E1C] text-white border-b border-white/10">
        {/* Hairline Benin Tricolor Ribbon */}
        <div className="h-[3px] w-full flex" aria-hidden="true">
          <div className="flex-1 bg-[#0A6836]" />
          <div className="flex-1 bg-[#E5B71A]" />
          <div className="flex-1 bg-[#B8292F]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-label="Vodun Days — Retour à l'accueil"
            className="shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-[#E5B71A]"
          >
            <img
              src={ASSETS.logo}
              alt="Vodun Days"
              className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-150 hover:opacity-90"
            />
          </button>

          {/* Zone 2: Clean Desktop Navigation (5 concise links) */}
          <nav
            ref={menuContainerRef}
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDesktopMenu === 'apropos'}
                onClick={() =>
                  setOpenDesktopMenu((prev) => (prev === 'apropos' ? null : 'apropos'))
                }
                className={`inline-flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isAboutActive
                    ? 'border-[#E5B71A] text-[#E5B71A]'
                    : 'border-transparent text-white/90 hover:text-white'
                }`}
              >
                <span>À propos</span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] opacity-75 transition-transform duration-150 ${
                    openDesktopMenu === 'apropos' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDesktopMenu === 'apropos' && (
                <div className="absolute left-0 mt-3 w-52 bg-white text-[#191D1A] rounded-xl shadow-xl border border-[#E5E3DC] py-2 z-50">
                  <button
                    type="button"
                    onClick={() => handleNav('about')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'about' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Présentation
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('culture')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'culture' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Culture Vodun
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('activities')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'activities' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Activités & scènes
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('program')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPage === 'program'
                  ? 'border-[#E5B71A] text-[#E5B71A]'
                  : 'border-transparent text-white/90 hover:text-white'
              }`}
            >
              Programme
            </button>

            <button
              type="button"
              onClick={() => handleNav('gallery')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPage === 'gallery'
                  ? 'border-[#E5B71A] text-[#E5B71A]'
                  : 'border-transparent text-white/90 hover:text-white'
              }`}
            >
              Galerie
            </button>

            <button
              type="button"
              onClick={() => handleNav('editions')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPage === 'editions'
                  ? 'border-[#E5B71A] text-[#E5B71A]'
                  : 'border-transparent text-white/90 hover:text-white'
              }`}
            >
              Éditions
            </button>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openDesktopMenu === 'infos'}
                onClick={() => setOpenDesktopMenu((prev) => (prev === 'infos' ? null : 'infos'))}
                className={`inline-flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isInfosActive
                    ? 'border-[#E5B71A] text-[#E5B71A]'
                    : 'border-transparent text-white/90 hover:text-white'
                }`}
              >
                <span>Infos</span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] opacity-75 transition-transform duration-150 ${
                    openDesktopMenu === 'infos' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDesktopMenu === 'infos' && (
                <div className="absolute right-0 mt-3 w-52 bg-white text-[#191D1A] rounded-xl shadow-xl border border-[#E5E3DC] py-2 z-50">
                  <button
                    type="button"
                    onClick={() => handleNav('practical')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'practical' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Infos pratiques
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('news')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'news' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Actualités
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('press')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'press' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Espace presse
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('search')}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                      currentPage === 'search' ? 'text-[#0A6836] font-semibold' : ''
                    }`}
                  >
                    Recherche
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-[#B8292F] text-white text-xs font-semibold tracking-wide hover:bg-[#962025] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-11 h-11 rounded-md flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Minimalist Mobile Menu (Right-aligned bold uppercase typography, NO icons — inspired by user attachment) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="lg:hidden fixed inset-0 z-50 bg-[#121614] text-[#FAF9F6] flex flex-col justify-between overflow-y-auto animate-soft-pop"
        >
          {/* Top bar inside overlay */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-label="Vodun Days — Accueil"
              className="cursor-pointer"
            >
              <img src={ASSETS.logo} alt="Vodun Days" className="h-9 w-auto object-contain" />
            </button>
            <button
              type="button"
              aria-label={t.nav.close}
              onClick={() => setMobileOpen(false)}
              className="w-11 h-11 flex items-center justify-center text-[#FAF9F6] hover:text-[#E5B71A] transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-2xl" aria-hidden="true" />
            </button>
          </div>

          {/* Right-aligned bold editorial navigation links — zero icons on labels */}
          <nav
            aria-label="Navigation mobile"
            className="flex-1 flex flex-col justify-center items-end px-7 sm:px-10 py-10 space-y-6"
          >
            {mobileGroups.map((group) => {
              const isOpen = openMobileGroup === group.id;
              return (
                <div key={group.id} className="w-full flex flex-col items-end">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleMobileGroup(group.id)}
                    className="inline-flex items-center justify-end gap-4 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#FAF9F6] hover:text-[#E5B71A] transition-colors cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <i
                      className={`fa-solid fa-arrow-down text-xl sm:text-2xl font-normal transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E5B71A]' : 'text-white/75'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 pr-10 flex flex-col items-end space-y-2.5">
                      {group.items.map((sub) => (
                        <button
                          key={sub.route}
                          type="button"
                          onClick={() => handleNav(sub.route)}
                          className={`text-base font-medium tracking-wide transition-colors cursor-pointer ${
                            currentPage === sub.route
                              ? 'text-[#E5B71A]'
                              : 'text-white/70 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none transition-colors cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-[#B8292F]'
                  : 'text-[#FAF9F6] hover:text-[#E5B71A]'
              }`}
            >
              CONTACT
            </button>
          </nav>

          {/* Quiet minimal footer info inside mobile overlay */}
          <div className="px-7 pb-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
            <span>Ouidah, Bénin</span>
            <span>02 – 09 janvier 2027</span>
          </div>
        </div>
      )}
    </>
  );
};
