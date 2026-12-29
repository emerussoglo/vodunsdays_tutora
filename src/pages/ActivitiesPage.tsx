import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ARTIST_SHOWCASE } from '../data/seedData';
import { ProgramCategory, ProgramItem } from '../types/content';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export const ActivitiesPage: React.FC = () => {
  const { t, programItems, savedProgramIds, toggleSavedProgram, navigate } = useApp();
  const [activeCategory, setActiveCategory] = useState<ProgramCategory | 'all'>('all');
  const [selectedActivity, setSelectedActivity] = useState<ProgramItem | null>(null);

  const categories: { id: ProgramCategory | 'all' }[] = [
    { id: 'all' },
    { id: 'arene' },
    { id: 'ceremonie' },
    { id: 'couvent' },
    { id: 'danse' },
    { id: 'concert' },
    { id: 'village' },
  ];

  const items =
    activeCategory === 'all'
      ? programItems
      : programItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Manifestations, spectacles et concerts"
        title="Activités & Scènes"
        description="Explorez les spectacles à l’Arène, les sorties sur les Places traditionnelles, les visites médiées des Couvents, les danses et le Village des festivités."
        breadcrumb={t.nav.activities}
      />

      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Discipline Filters */}
          <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-[#E5E3DC]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? cat.id === 'arene'
                      ? 'bg-[#B8292F] text-white'
                      : 'bg-[#0A2E1C] text-white'
                    : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                }`}
              >
                {t.categories[cat.id]}
              </button>
            ))}
          </div>

          {/* Grid of Activity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => {
              const saved = savedProgramIds.includes(item.id);
              const isArena = item.zone === 'arene';
              return (
                <Reveal key={item.id} delay={(idx % 3) * 60}>
                  <article className="bg-white border border-[#E5E3DC] hover:border-[#0A2E1C]/40 rounded-2xl overflow-hidden flex flex-col h-full transition-colors">
                    <div className="aspect-[4/3] bg-[#EEF4F0] overflow-hidden relative">
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A625B] mb-2">
                        <span className={isArena ? 'text-[#B8292F]' : 'text-[#0A6836]'}>
                          {t.categories[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dayLabel}</span>
                      </div>

                      <h2 className="font-display text-xl font-bold text-[#0A2E1C] mb-2">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#5A625B] leading-relaxed line-clamp-3 mb-5 flex-1">
                        {item.description}
                      </p>

                      <div className="text-xs text-[#5A625B] space-y-1.5 mb-5">
                        <div className="flex items-center gap-2 tabular-nums">
                          <i className="fa-regular fa-clock text-[#B8292F] w-3.5" aria-hidden="true" />
                          <span>{item.timeSlot}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <i
                            className="fa-solid fa-location-dot text-[#0A6836] w-3.5"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.location}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E5E3DC] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedActivity(item)}
                          className={`text-sm font-semibold cursor-pointer ${
                            isArena
                              ? 'text-[#B8292F] hover:text-[#962025]'
                              : 'text-[#0A6836] hover:text-[#0A2E1C]'
                          }`}
                        >
                          Détails <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSavedProgram(item.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            saved
                              ? 'bg-[#EEF4F0] text-[#0A6836]'
                              : 'bg-[#FAF9F6] text-[#5A625B] hover:text-[#0A2E1C]'
                          }`}
                        >
                          <i
                            className={`${saved ? 'fa-solid' : 'fa-regular'} fa-bookmark`}
                            aria-hidden="true"
                          />
                          <span>{saved ? 'Enregistré' : 'Sauvegarder'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCÈNES & PERFORMANCES LIVE (harmonized deep forest band, no artist names) */}
      <section className="py-16 lg:py-20 bg-[#0A2E1C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B71A] mb-2">
                Concerts &amp; performances live
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Ambiances des scènes de Ouidah
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="text-sm font-semibold text-[#E5B71A] hover:text-white border-b border-[#E5B71A] hover:border-white pb-0.5 self-start md:self-auto transition-colors cursor-pointer"
            >
              Ouvrir la galerie{' '}
              <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTIST_SHOWCASE.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <div className="space-y-3 group">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#071F13]">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E5B71A] mb-1">
                      {item.edition}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white mb-1">{item.name}</h3>
                    <p className="text-xs text-white/75 leading-relaxed">{item.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#071F13]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E5E3DC] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] bg-[#EEF4F0] relative">
              <SafeImage
                src={selectedActivity.imageUrl}
                alt={selectedActivity.title}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                aria-label={t.nav.close}
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A2E1C]/80 text-white hover:bg-[#B8292F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A625B]">
                <span
                  className={
                    selectedActivity.zone === 'arene' ? 'text-[#B8292F]' : 'text-[#0A6836]'
                  }
                >
                  {t.zones[selectedActivity.zone]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedActivity.dayFullLabel}</span>
                {selectedActivity.vipPrice && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B8292F] font-bold">{selectedActivity.vipPrice}</span>
                  </>
                )}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2E1C]">
                {selectedActivity.title}
              </h2>

              <p className="text-sm sm:text-base text-[#5A625B] leading-relaxed">
                {selectedActivity.description}
              </p>

              <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#191D1A]">
                <div className="flex items-center gap-2.5">
                  <i className="fa-regular fa-clock text-[#B8292F]" aria-hidden="true" />
                  <span className="tabular-nums font-medium">{selectedActivity.timeSlot}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="fa-solid fa-location-dot text-[#0A6836]" aria-hidden="true" />
                  <span className="font-medium">{selectedActivity.location}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedActivity(null);
                    navigate('program');
                  }}
                  className="text-sm font-semibold text-[#0A6836] hover:underline cursor-pointer"
                >
                  Voir dans le programme complet
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleSavedProgram(selectedActivity.id)}
                    className="px-4 py-2 rounded-full bg-[#E5B71A] text-[#0A2E1C] text-xs font-bold hover:bg-[#d8aa12] transition-colors cursor-pointer"
                  >
                    {savedProgramIds.includes(selectedActivity.id)
                      ? t.common.savedInItinerary
                      : t.common.saveToItinerary}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    className="px-4 py-2 rounded-full border border-[#E5E3DC] text-xs font-semibold text-[#191D1A] hover:bg-[#FAF9F6] cursor-pointer"
                  >
                    {t.nav.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
