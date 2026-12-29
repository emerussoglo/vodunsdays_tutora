import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export const BackToTopButton: React.FC = () => {
  const { t } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.common.backToTop}
      title={t.common.backToTop}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#B8292F] text-white shadow-lg border border-white/40 hover:bg-[#0A2E1C] focus-visible:outline-[#E5B71A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      <i className="fa-solid fa-arrow-up text-sm" aria-hidden="true" />
    </button>
  );
};
