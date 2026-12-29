import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { OFFICIAL_DAYS, OFFICIAL_PROGRAM_PDF, OFFICIAL_TARIFFS } from '../data/seedData';
import { ProgramZone } from '../types/content';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

const ZONE_STYLES: Record<ProgramZone, { labelColor: string; icon: string }> = {
  arene: {
    labelColor: 'bg-[#B8292F] text-white',
    icon: 'fa-solid fa-fire text-[#B8292F]',
  },
  places: {
    labelColor: 'bg-[#0A6836] text-white',
    icon: 'fa-solid fa-landmark text-[#0A6836]',
  },
  couvents: {
    labelColor: 'bg-[#E5B71A] text-[#0A2E1C]',
    icon: 'fa-solid fa-torii-gate text-[#0A6836]',
  },
  village: {
    labelColor: 'bg-[#0A2E1C] text-white',
    icon: 'fa-solid fa-music text-[#B8292F]',
  },
};

export const ProgramPage: React.FC = () => {
  const { t, programItems, savedProgramIds, toggleSavedProgram, navigate } = useApp();
  const [selectedDay, setSelectedDay] = useState<number | 'all'>('all');
  const [selectedZone, setSelectedZone] = useState<ProgramZone | 'all'>('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const filteredItems = useMemo(() => {
    return programItems.filter((item) => {
      if (selectedDay !== 'all' && item.dayNumber !== selectedDay) return false;
      if (selectedZone !== 'all' && item.zone !== selectedZone) return false;
      if (onlySaved && !savedProgramIds.includes(item.id)) return false;
      return true;
    });
  }, [programItems, selectedDay, selectedZone, onlySaved, savedProgramIds]);

  const zones: (ProgramZone | 'all')[] = ['all', 'arene', 'places', 'couvents', 'village'];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        accentTone="red"
        kicker="Programme officiel · Du 2 au 9 janvier 2027"
        title="Programme des Vodun Days 2027"
        description="Huit journées de célébration à Ouidah autour de quatre univers : Les Places, Les Couvents, l’Arène et le Village des festivités."
        breadcrumb={t.nav.program}
        infoNote="Accès gratuit pour tous du 2 au 9 janvier 2027. Temple des Pythons : 2 000 FCFA. Places VIP Arène dès 10 000 FCFA sur boutique.vodundays.bj."
      />

      {/* Official PDF Download Bar */}
      <div className="bg-[#071F13] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85">
            <i className="fa-solid fa-file-pdf text-[#E5B71A]" aria-hidden="true" />
            <span>Document complet officiel des 8 journées (Ouidah 2027)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={OFFICIAL_PROGRAM_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B71A] text-[#0A2E1C] text-xs font-bold hover:bg-white transition-colors"
            >
              <i className="fa-solid fa-download text-[10px]" aria-hidden="true" />
              <span>Télécharger le PDF</span>
            </a>
            <a
              href={OFFICIAL_TARIFFS.vipArena.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors"
            >
              <i className="fa-solid fa-ticket text-[10px]" aria-hidden="true" />
              <span>Places VIP Arène</span>
            </a>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDay === 'all'
                    ? 'bg-[#B8292F] text-white'
                    : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                }`}
              >
                Les 8 journées
              </button>
              {OFFICIAL_DAYS.map((day) => (
                <button
                  key={day.dayNumber}
                  type="button"
                  onClick={() => setSelectedDay(day.dayNumber)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    selectedDay === day.dayNumber
                      ? 'bg-[#0A6836] text-white'
                      : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A6836] hover:text-[#0A2E1C]'
                  }`}
                >
                  J{day.dayNumber} · {day.shortLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                onlySaved
                  ? 'bg-[#E5B71A] text-[#0A2E1C]'
                  : 'bg-white text-[#0A2E1C] border border-[#E5E3DC] hover:border-[#0A2E1C]'
              }`}
            >
              <i
                className={`${onlySaved ? 'fa-solid' : 'fa-regular'} fa-bookmark text-xs`}
                aria-hidden="true"
              />
              <span>Mon parcours ({savedProgramIds.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5E3DC]/70">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A625B] mr-1">
              Espaces :
            </span>
            {zones.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedZone === zone
                    ? zone === 'arene'
                      ? 'bg-[#B8292F] text-white'
                      : 'bg-[#0A2E1C] text-white'
                    : 'bg-white text-[#5A625B] hover:text-[#0A2E1C] border border-[#E5E3DC]'
                }`}
              >
                {t.zones[zone]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule List */}
      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredItems.length === 0 ? (
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-10 text-center max-w-xl mx-auto">
              <i
                className="fa-regular fa-calendar-xmark text-3xl text-[#B8292F] mb-3"
                aria-hidden="true"
              />
              <h2 className="font-display text-xl font-bold text-[#0A2E1C] mb-2">
                Aucun rendez-vous pour ces critères
              </h2>
              <p className="text-sm text-[#5A625B] mb-5">
                {onlySaved
                  ? "Vous n'avez pas encore ajouté de rendez-vous à votre parcours."
                  : 'Essayez de réinitialiser les filtres de journée ou d’espace.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDay('all');
                  setSelectedZone('all');
                  setOnlySaved(false);
                }}
                className="px-5 py-2 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors cursor-pointer"
              >
                Afficher les 8 journées
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredItems.map((item, idx) => {
                const isSaved = savedProgramIds.includes(item.id);
                const style = ZONE_STYLES[item.zone];
                return (
                  <Reveal key={item.id} delay={(idx % 4) * 50}>
                    <article className="bg-white border border-[#E5E3DC] hover:border-[#0A2E1C]/40 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors">
                      <div className="md:col-span-3 aspect-[16/10] md:aspect-auto bg-[#EEF4F0] relative">
                        <SafeImage
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover object-top"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${style.labelColor}`}
                        >
                          {t.zones[item.zone]}
                        </span>
                      </div>

                      <div className="md:col-span-9 p-6 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A625B]">
                              <span
                                className={`tabular-nums ${
                                  item.zone === 'arene' ? 'text-[#B8292F]' : 'text-[#0A6836]'
                                }`}
                              >
                                Jour {item.dayNumber} · {item.dayFullLabel}
                              </span>
                              {item.vipPrice && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#B8292F] font-bold">{item.vipPrice}</span>
                                </>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleSavedProgram(item.id)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                isSaved
                                  ? 'bg-[#EEF4F0] text-[#0A6836]'
                                  : 'bg-[#FAF9F6] text-[#5A625B] hover:text-[#0A2E1C]'
                              }`}
                            >
                              <i
                                className={`${isSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark`}
                                aria-hidden="true"
                              />
                              <span>
                                {isSaved ? t.common.savedInItinerary : t.common.saveToItinerary}
                              </span>
                            </button>
                          </div>

                          <h2 className="font-display text-2xl font-bold text-[#0A2E1C] mb-2">
                            {item.title}
                          </h2>
                          <p className="text-sm text-[#5A625B] leading-relaxed max-w-3xl">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#191D1A]">
                          <div className="flex flex-wrap items-center gap-5">
                            <span className="inline-flex items-center gap-2 font-medium tabular-nums">
                              <i className="fa-regular fa-clock text-[#B8292F]" aria-hidden="true" />
                              <span>{item.timeSlot}</span>
                            </span>
                            <span className="inline-flex items-center gap-2 font-medium">
                              <i className={style.icon} aria-hidden="true" />
                              <span>{item.location}</span>
                            </span>
                          </div>

                          {item.accessNote && (
                            <span className="text-xs text-[#5A625B] font-medium">
                              {item.accessNote}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Official Access & Tariffs */}
      <section className="py-16 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                Billetterie &amp; conditions d’accès
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C]">
                Accès et tarifs — Vodun Days 2027
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('practical')}
              className="text-sm font-semibold text-[#0A6836] hover:underline self-start md:self-auto cursor-pointer"
            >
              Infos pratiques{' '}
              <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-[#0A2E1C] text-white rounded-2xl p-7 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E5B71A]">
                  Accès général
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {OFFICIAL_TARIFFS.generalAccess.title}
                </h3>
                <p className="text-xs font-medium text-white/85">
                  {OFFICIAL_TARIFFS.generalAccess.period}
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  {OFFICIAL_TARIFFS.generalAccess.details}
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-7 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[#0A2E1C]">
                    {OFFICIAL_TARIFFS.templePythons.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-[#FAF4DF] text-[#0A2E1C] font-display text-sm font-bold tabular-nums">
                    {OFFICIAL_TARIFFS.templePythons.price}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0A6836]">
                  {OFFICIAL_TARIFFS.templePythons.hours}
                </p>
                <p className="text-sm text-[#5A625B] leading-relaxed">
                  {OFFICIAL_TARIFFS.templePythons.details}
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7 bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E3DC]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8292F]">
                    À l’Arène · Placement privilégié
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0A2E1C]">
                    Places VIP pour les spectacles à l’Arène
                  </h3>
                </div>
                <a
                  href={OFFICIAL_TARIFFS.vipArena.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors self-start sm:self-auto"
                >
                  <i className="fa-solid fa-ticket text-[10px]" aria-hidden="true" />
                  <span>boutique.vodundays.bj</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#F9EFEF] border border-[#B8292F]/15 rounded-xl p-5 space-y-3">
                  <p className="font-display text-lg font-bold text-[#B8292F] tabular-nums">
                    {OFFICIAL_TARIFFS.vipArena.tier20k.price}
                  </p>
                  <ul className="space-y-3 text-sm">
                    {OFFICIAL_TARIFFS.vipArena.tier20k.shows.map((s) => (
                      <li key={s.title} className="border-b border-[#B8292F]/10 pb-2 last:border-0 last:pb-0">
                        <p className="font-semibold text-[#0A2E1C]">{s.title}</p>
                        <p className="text-xs text-[#5A625B] mt-0.5">{s.date}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-[#E5E3DC] rounded-xl p-5 space-y-3">
                  <p className="font-display text-lg font-bold text-[#0A6836] tabular-nums">
                    {OFFICIAL_TARIFFS.vipArena.tier10k.price}
                  </p>
                  <ul className="space-y-3 text-sm">
                    {OFFICIAL_TARIFFS.vipArena.tier10k.shows.map((s) => (
                      <li key={s.title} className="border-b border-[#E5E3DC] pb-2 last:border-0 last:pb-0">
                        <p className="font-semibold text-[#0A2E1C]">{s.title}</p>
                        <p className="text-xs text-[#5A625B] mt-0.5">{s.date}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
