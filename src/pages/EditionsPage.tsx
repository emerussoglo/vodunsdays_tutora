import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EDITION_ARCHIVES, OFFICIAL_PROGRAM_PDF } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export const EditionsPage: React.FC = () => {
  const { t, navigate } = useApp();
  const [selectedYear, setSelectedYear] = useState<string>(EDITION_ARCHIVES[0].year);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const currentEdition =
    EDITION_ARCHIVES.find((e) => e.year === selectedYear) || EDITION_ARCHIVES[0];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        accentTone="red"
        kicker="Mémoire & Archives chronologiques (2019 – 2027)"
        title="Éditions précédentes"
        description="Retrouvez en images les éditions passées à Ouidah — photos, conférences, cérémonies traditionnelles et concerts."
        breadcrumb={t.nav.editions}
      />

      {/* Forward-looking 2027 Banner */}
      <section className="bg-[#071F13] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold text-[#E5B71A] uppercase tracking-[0.16em]">
              Prochaine édition · 02 – 09 janvier 2027 · Ouidah
            </p>
            <p className="font-display text-lg font-bold text-white">
              Préparez l’édition 2027 — ses photos rejoindront bientôt ces archives
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('program')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B71A] text-[#0A2E1C] text-xs font-bold hover:bg-white transition-colors cursor-pointer"
            >
              <span>Programme 2027</span>
            </button>
            <a
              href={OFFICIAL_PROGRAM_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              <i className="fa-solid fa-file-pdf text-[#E5B71A]" aria-hidden="true" />
              <span>PDF Officiel</span>
            </a>
          </div>
        </div>
      </section>

      {/* Year selector */}
      <div className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A625B] mr-2">
            Édition
          </span>
          {EDITION_ARCHIVES.map((ed) => (
            <button
              key={ed.year}
              type="button"
              onClick={() => setSelectedYear(ed.year)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                selectedYear === ed.year
                  ? 'bg-[#B8292F] text-white'
                  : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
              }`}
            >
              {ed.year}
            </button>
          ))}
        </div>
      </div>

      {/* Active Edition Archive Detail */}
      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal variant="left" className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white">
                <SafeImage
                  src={currentEdition.imageUrl}
                  alt={`Vodun Days ${currentEdition.year}`}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
                <div className="px-5 py-3.5 flex items-center justify-between text-xs text-[#5A625B]">
                  <span className="font-semibold text-[#0A2E1C]">{currentEdition.dates}</span>
                  <span>{currentEdition.location}</span>
                </div>
              </div>

              <div className="bg-[#0A2E1C] text-white rounded-2xl p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E5B71A]">
                  Scènes &amp; ensembles musicaux ({currentEdition.year})
                </p>
                <ul className="space-y-2 text-sm text-white/85">
                  {currentEdition.artists.map((entry) => (
                    <li key={entry} className="flex items-start gap-2.5">
                      <span className="text-[#E5B71A] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E5B71A] shrink-0" aria-hidden="true" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                <span className="text-[#B8292F]">{currentEdition.eraLabel}</span>
                <span aria-hidden="true" className="text-[#5A625B]">·</span>
                <span className="text-[#0A6836] tabular-nums">Édition {currentEdition.year}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] leading-tight">
                {currentEdition.theme}
              </h2>

              <p className="text-base text-[#5A625B] leading-relaxed max-w-2xl">
                {currentEdition.summary}
              </p>

              <div className="bg-[#EEF4F0] border border-[#E5E3DC] rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#0A2E1C]">
                  Temps forts de l’édition {currentEdition.year}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#191D1A]/85">
                  {currentEdition.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <i
                        className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F9EFEF] border border-[#B8292F]/15 rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#0A2E1C]">
                  Conférences, colloques &amp; médiations
                </h3>
                <ul className="space-y-2.5 text-sm text-[#191D1A]/85">
                  {currentEdition.conferences.map((conf) => (
                    <li key={conf} className="flex items-start gap-2.5">
                      <i
                        className="fa-solid fa-angle-right text-[#B8292F] mt-1 shrink-0 text-xs"
                        aria-hidden="true"
                      />
                      <span>{conf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#5A625B] italic">{currentEdition.note}</p>
            </Reveal>
          </div>

          {/* Edition Photo Album */}
          <div className="pt-10 border-t border-[#E5E3DC]">
            <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8292F] mb-1">
                  Album photo
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0A2E1C]">
                  Édition {currentEdition.year}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('gallery')}
                className="text-sm font-semibold text-[#0A6836] hover:underline self-start sm:self-auto cursor-pointer"
              >
                Ouvrir la galerie{' '}
                <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {currentEdition.galleryImages.map((imgUrl, idx) => (
                <Reveal key={`${currentEdition.year}-${idx}`} variant="scale" delay={(idx % 3) * 60}>
                  <button
                    type="button"
                    onClick={() => setLightboxImg(imgUrl)}
                    className="rounded-xl overflow-hidden cursor-pointer group aspect-[4/3] w-full bg-[#0A2E1C] block"
                  >
                    <SafeImage
                      src={imgUrl}
                      alt={`Vodun Days ${currentEdition.year} — Image ${idx + 1}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Lightbox */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#071F13]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black rounded-2xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={lightboxImg}
              alt={`Archive photo — Édition ${currentEdition.year}`}
              className="w-full max-h-[82vh] object-contain"
            />
            <button
              type="button"
              aria-label={t.nav.close}
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#B8292F] text-white hover:bg-[#962025] flex items-center justify-center cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
