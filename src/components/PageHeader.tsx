import React from 'react';
import { useApp } from '../context/AppContext';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb: string;
  infoNote?: string;
  accentTone?: 'green' | 'red';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  description,
  breadcrumb,
  infoNote,
  accentTone = 'green',
}) => {
  const { navigate, t } = useApp();

  return (
    <section
      className={`text-white border-b border-white/10 ${
        accentTone === 'red' ? 'bg-[#5E1519]' : 'bg-[#0A2E1C]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-white/70 mb-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-[#E5B71A] transition-colors cursor-pointer"
          >
            {t.nav.home}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-white/95 font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B71A] mb-3">
            {kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08] mb-4">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>

        {infoNote && (
          <p className="mt-7 pt-5 border-t border-white/15 text-xs text-white/80 leading-relaxed max-w-2xl">
            {infoNote}
          </p>
        )}
      </div>
    </section>
  );
};
