import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS, OFFICIAL_PROGRAM_PDF, SOCIAL_LINKS } from '../data/seedData';
import { PageRoute } from '../types/content';

type LegalModalType = 'legal' | 'privacy' | 'accessibility' | null;

interface FooterProps {
  onOpenCookies?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCookies }) => {
  const { t, navigate } = useApp();
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const go = (page: PageRoute) => navigate(page);

  return (
    <footer className="bg-[#071F13] text-white">
      {/* Hairline Benin Tricolor Accent */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="flex-1 bg-[#0A6836]" />
        <div className="flex-1 bg-[#E5B71A]" />
        <div className="flex-1 bg-[#B8292F]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => go('home')}
              className="inline-block cursor-pointer focus-visible:outline-white"
              aria-label="Vodun Days — Accueil"
            >
              <img src={ASSETS.logo} alt="Vodun Days" className="h-11 w-auto object-contain" />
            </button>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              02 – 09 janvier 2027 · Ouidah, République du Bénin. Arts, culture et spiritualité
              Vodun.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-[#B8292F] hover:text-white hover:border-[#B8292F] transition-colors"
                >
                  <i className={`${item.icon} text-xs`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Explorer */}
          <div className="lg:col-span-2">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#E5B71A] font-semibold mb-4">
              Découvrir
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              {(
                [
                  ['about', 'À propos'],
                  ['culture', 'Culture Vodun'],
                  ['program', 'Programme 2027'],
                  ['editions', 'Éditions passées'],
                ] as [PageRoute, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => go(route)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Médias */}
          <div className="lg:col-span-2">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#E5B71A] font-semibold mb-4">
              Médias
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => go('gallery')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Galerie
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('news')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Actualités
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('press')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Espace presse
                </button>
              </li>
            </ul>
          </div>

          {/* Pratique */}
          <div className="lg:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#E5B71A] font-semibold mb-4">
              Informations
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => go('practical')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Infos pratiques & tarifs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <a
                  href={OFFICIAL_PROGRAM_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5B71A] transition-colors"
                >
                  Programme officiel (PDF)
                </a>
              </li>
              <li>
                <a
                  href="https://boutique.vodundays.bj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5B71A] transition-colors"
                >
                  Billetterie VIP
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-white/60">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalModal('legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.footer.legal}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('accessibility')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.footer.accessibility}
            </button>
            {onOpenCookies && (
              <button
                type="button"
                onClick={onOpenCookies}
                className="hover:text-[#E5B71A] transition-colors cursor-pointer"
              >
                Préférences cookies
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Institutional Info Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white text-[#191D1A] max-w-xl w-full rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#E5E3DC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="font-display text-2xl font-bold text-[#0A2E1C]">
                {legalModal === 'legal' && t.footer.legal}
                {legalModal === 'privacy' && t.footer.privacy}
                {legalModal === 'accessibility' && t.footer.accessibility}
              </h3>
              <button
                type="button"
                aria-label={t.nav.close}
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 rounded-full hover:bg-[#FAF9F6] flex items-center justify-center text-[#5A625B] cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-base" aria-hidden="true" />
              </button>
            </div>

            {legalModal === 'legal' && (
              <div className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <p>
                  Ce site est une réalisation académique conçue dans le cadre du projet tutoré Web
                  de Licence 3 — Sciences de l’information et du document (2026–2027), consacrée à
                  la valorisation des Vodun Days à Ouidah (Bénin).
                </p>
                <p>
                  Portail officiel de référence :{' '}
                  <a
                    href="https://vodundays.bj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A6836] underline font-medium"
                  >
                    vodundays.bj
                  </a>
                  .
                </p>
              </div>
            )}

            {legalModal === 'privacy' && (
              <div className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <p>
                  Les préférences de visite (parcours sauvegardé et choix cookies) sont stockées
                  localement dans votre navigateur. Les messages transmis via les formulaires sont
                  enregistrés de façon sécurisée pour le traitement de votre demande.
                </p>
              </div>
            )}

            {legalModal === 'accessibility' && (
              <div className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <p>
                  Le portail Vodun Days est conçu dans le respect des exigences d’accessibilité :
                  contrastes lisibles, navigation au clavier, respect de la préférence de réduction
                  des animations et adaptation mobile, tablette et ordinateur.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 rounded-full bg-[#0A2E1C] text-white text-sm font-semibold hover:bg-[#0A6836] transition-colors cursor-pointer"
              >
                {t.nav.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
