import React, { useEffect, useState } from 'react';

const COOKIE_STORAGE_KEY = 'vodun_days_cookie_preferences';

interface CookieConsentProps {
  forceOpen?: boolean;
  onCloseForced?: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ forceOpen = false, onCloseForced }) => {
  const [visible, setVisible] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 650);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [forceOpen]);

  const handleChoice = (value: 'accepted' | 'refused') => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, value);
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    setShowPolicy(false);
    onCloseForced?.();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-dialog-title"
      className="fixed inset-0 z-50 bg-[#071F13]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="animate-soft-pop bg-white text-[#191D1A] w-full max-w-[400px] rounded-2xl shadow-2xl border border-[#E5E3DC] overflow-hidden">
        {/* Subtle harmonized tricolor top accent */}
        <div className="h-1 w-full flex" aria-hidden="true">
          <div className="flex-1 bg-[#0A6836]" />
          <div className="flex-1 bg-[#E5B71A]" />
          <div className="flex-1 bg-[#B8292F]" />
        </div>

        <div className="px-7 py-8 text-center">
          <div
            className="w-12 h-12 rounded-full bg-[#FAF4DF] text-[#9A6E00] mx-auto mb-5 flex items-center justify-center"
            aria-hidden="true"
          >
            <i className="fa-solid fa-cookie-bite text-xl" />
          </div>

          <h2
            id="cookie-dialog-title"
            className="font-display text-2xl font-extrabold tracking-tight text-[#0A2E1C] mb-3"
          >
            Votre confidentialité
          </h2>

          {!showPolicy ? (
            <>
              <p className="text-sm text-[#5A625B] leading-relaxed mb-4">
                Pour faciliter votre navigation et conserver votre parcours de visite, ce site
                utilise uniquement des traceurs techniques essentiels. Aucun suivi publicitaire
                n’est déposé sans votre accord.
              </p>

              <button
                type="button"
                onClick={() => setShowPolicy(true)}
                className="text-xs font-semibold text-[#0A6836] underline underline-offset-4 hover:text-[#B8292F] transition-colors mb-7 cursor-pointer"
              >
                En savoir plus sur la confidentialité
              </button>
            </>
          ) : (
            <div className="text-left bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl p-4 mb-6 space-y-2 text-xs text-[#5A625B] leading-relaxed">
              <p className="font-semibold text-[#191D1A]">Politique de gestion des cookies</p>
              <p>
                Les préférences de visite (comme vos spectacles ajoutés à « Mon parcours » et votre
                choix cookies) sont enregistrées localement dans votre navigateur.
              </p>
              <p>
                Aucune donnée personnelle n’est revendue ni utilisée à des fins publicitaires. Vous
                pouvez modifier ce choix à tout moment depuis le pied de page.
              </p>
              <button
                type="button"
                onClick={() => setShowPolicy(false)}
                className="text-[#0A6836] font-semibold underline cursor-pointer pt-1"
              >
                Retour
              </button>
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="w-full py-3.5 px-6 rounded-full bg-[#0A2E1C] text-white text-sm font-semibold hover:bg-[#0A6836] transition-colors cursor-pointer"
            >
              Accepter et continuer
            </button>
            <button
              type="button"
              onClick={() => handleChoice('refused')}
              className="w-full py-3.5 px-6 rounded-full bg-white text-[#191D1A] border border-[#D4D2C9] text-sm font-semibold hover:bg-[#FAF9F6] hover:border-[#B8292F] hover:text-[#B8292F] transition-colors cursor-pointer"
            >
              Refuser les optionnels
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
