import React from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS, EDITION_ARCHIVES, OFFICIAL_PROGRAM_PDF, SOCIAL_LINKS } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { CountUpNumber } from '../components/CountUpNumber';

export const HomePage: React.FC = () => {
  const { navigate, programItems, mediaItems } = useApp();

  const arenaHighlights = programItems.filter((item) => item.zone === 'arene').slice(0, 4);
  const galleryPreview = mediaItems.filter((m) => m.mediaType === 'photo').slice(0, 6);

  const culturePillars = [
    {
      index: '01',
      title: 'Zangbéto',
      desc: 'Gardiens de la nuit et chorégraphies en raphia.',
      image: ASSETS.vodunZangbeto,
    },
    {
      index: '02',
      title: 'Egungun',
      desc: 'Parures brodées et hommage aux ancêtres.',
      image: ASSETS.vodunOlobamandja,
    },
    {
      index: '03',
      title: 'Danses & couvents',
      desc: 'Rythmes sacrés et médiation à Ouidah.',
      image: ASSETS.danseuseTurquoise,
    },
  ];

  return (
    <div className="bg-[#FAF9F6] text-[#191D1A]">
      {/* 1. HERO — Calm, concise, authentic Porte du Non-Retour */}
      <section className="relative bg-[#071F13] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={ASSETS.porteNonRetour}
            alt="La Porte du Non-Retour sur la plage de Ouidah"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071F13]/92 via-[#0A2E1C]/68 to-[#071F13]/28"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071F13]/88 via-transparent to-[#071F13]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B71A] mb-4">
              02 – 09 janvier 2027 · Ouidah, Bénin
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white mb-4">
              Vodun Days
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
              Huit jours d’arts, de culture et de spiritualité entre places historiques, couvents sacrés et grandes scènes de l’Arène.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate('program')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B8292F] text-white text-sm font-semibold hover:bg-[#962025] transition-colors cursor-pointer"
              >
                <span>Programme 2027</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Découvrir</span>
              </button>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55 mb-0.5">Lieu</p>
              <p className="font-medium text-white">Ouidah · Littoral du Bénin</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55 mb-0.5">Dates</p>
              <p className="font-medium text-[#E5B71A]">Du 2 au 9 janvier 2027</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55 mb-0.5">Accès</p>
              <p className="font-medium text-white">Gratuit · VIP dès 10 000 FCFA</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRÉSENTATION & CHIFFRES ANIMÉS */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal variant="left" className="lg:col-span-5">
              <div className="aspect-[4/5] max-h-[460px] w-full rounded-2xl overflow-hidden bg-[#EEF4F0]">
                <SafeImage
                  src={ASSETS.vodunEgungunBeach}
                  alt="Parure cérémonielle Egungun sur le littoral de Ouidah"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F]">
                L’événement
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] leading-[1.14] text-balance">
                Le grand rendez-vous du patrimoine Vodun et des arts vivants.
              </h2>
              <p className="text-base text-[#5A625B] leading-relaxed max-w-xl">
                Chaque janvier à Ouidah, les Vodun Days réunissent cérémonies traditionnelles, visites médiées des couvents et créations musicales sur la côte atlantique.
              </p>

              <div className="pt-6 border-t border-[#E5E3DC] grid grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-3xl sm:text-5xl font-bold text-[#B8292F] leading-none">
                    <CountUpNumber target={8} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A625B] mt-2">jours de fête</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-5xl font-bold text-[#0A6836] leading-none">
                    <CountUpNumber target={9} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A625B] mt-2">sites &amp; couvents</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-5xl font-bold text-[#0A2E1C] leading-none">
                    <CountUpNumber target={100} suffix="%" />
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A625B] mt-2">accès libre</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2E1C] border-b border-[#0A2E1C] pb-0.5 hover:text-[#B8292F] hover:border-[#B8292F] transition-colors cursor-pointer"
                >
                  <span>En savoir plus</span>
                  <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                </button>
                <a
                  href={OFFICIAL_PROGRAM_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#5A625B] hover:text-[#0A2E1C] transition-colors"
                >
                  <i className="fa-solid fa-file-pdf text-[#B8292F]" aria-hidden="true" />
                  <span>Programme officiel (PDF)</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. TEMPS FORTS À L'ARÈNE — Hairline list */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                Programme 2027
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C]">
                Temps forts à l’Arène
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('program')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2E1C] border-b border-[#0A2E1C] pb-0.5 hover:text-[#B8292F] hover:border-[#B8292F] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Tout le programme</span>
              <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="border-t border-[#E5E3DC] divide-y divide-[#E5E3DC]">
            {arenaHighlights.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => navigate('program')}
                  className="w-full py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8292F] tabular-nums w-20 shrink-0">
                      {item.dayLabel}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold text-[#0A2E1C] group-hover:text-[#B8292F] transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-[#5A625B] shrink-0">
                    <span className="tabular-nums">{item.timeSlot}</span>
                    <i
                      className="fa-solid fa-arrow-right text-xs text-[#0A2E1C]/40 group-hover:text-[#B8292F] group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CULTURE & PHOTOTHÈQUE ÉPURÉE (zéro nom d'artiste) */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A6836] mb-2">
                  Patrimoine vivant
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C]">
                  Traditions &amp; rites
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('culture')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2E1C] border-b border-[#0A2E1C] pb-0.5 hover:text-[#0A6836] hover:border-[#0A6836] transition-colors self-start sm:self-auto cursor-pointer"
              >
                <span>Explorer la culture</span>
                <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {culturePillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 90}>
                  <article
                    onClick={() => navigate('culture')}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EEF4F0]">
                      <SafeImage
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-1">
                      <h3 className="font-display text-xl font-bold text-[#0A2E1C] group-hover:text-[#0A6836] transition-colors">
                        {pillar.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#B8292F] tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <p className="text-sm text-[#5A625B] leading-relaxed">{pillar.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Lightweight photo strip — zero text below images */}
          <div>
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                  Photothèque
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C]">
                  Instantanés de Ouidah
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('gallery')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2E1C] border-b border-[#0A2E1C] pb-0.5 hover:text-[#B8292F] hover:border-[#B8292F] transition-colors self-start sm:self-auto cursor-pointer"
              >
                <span>Ouvrir la galerie</span>
                <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {galleryPreview.map((media, idx) => (
                <Reveal key={media.id} variant="scale" delay={idx * 60}>
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    aria-label={media.title}
                    className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0A2E1C] cursor-pointer block"
                  >
                    <SafeImage
                      src={media.thumbnailUrl || media.url}
                      alt={media.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ÉDITIONS PASSÉES & INFOS CLÉS */}
      <section className="py-16 lg:py-20 bg-[#0A2E1C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B71A] mb-2">
                Archives 2019 – 2026
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Éditions précédentes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('editions')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5B71A] border-b border-[#E5B71A] pb-0.5 hover:text-white hover:border-white transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Toutes les éditions</span>
              <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDITION_ARCHIVES.slice(0, 3).map((ed, idx) => (
              <Reveal key={ed.year} delay={idx * 80}>
                <article
                  onClick={() => navigate('editions')}
                  className="group cursor-pointer space-y-3"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#071F13]">
                    <SafeImage
                      src={ed.imageUrl}
                      alt={`Édition ${ed.year} des Vodun Days`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl font-bold text-[#E5B71A] tabular-nums">
                      {ed.year}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-white/65">
                      {ed.dates}
                    </span>
                  </div>
                  <p className="text-sm text-white/80 line-clamp-2 leading-relaxed">{ed.theme}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/85">
              <span>Entrée libre sur les Places &amp; Couvents</span>
              <span className="hidden sm:inline text-white/30">·</span>
              <span>Temple des Pythons : 2 000 FCFA</span>
              <span className="hidden sm:inline text-white/30">·</span>
              <span>VIP Arène dès 10 000 FCFA</span>
            </div>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.slice(0, 4).map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/85 hover:bg-[#E5B71A] hover:text-[#0A2E1C] hover:border-[#E5B71A] transition-colors"
                >
                  <i className={`${item.icon} text-sm`} aria-hidden="true" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => navigate('practical')}
                className="ml-2 px-4 py-2 rounded-full bg-white text-[#0A2E1C] text-xs font-semibold hover:bg-[#E5B71A] transition-colors cursor-pointer"
              >
                Infos pratiques
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
