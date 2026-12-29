import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MediaCategory, MediaItem, MediaType } from '../types/content';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

const MEDIA_CAT_LABELS: Record<MediaCategory | 'all', string> = {
  all: 'Tout',
  ceremonies: 'Cérémonies',
  artistes: 'Scènes & Concerts',
  danses: 'Danses',
  ouidah: 'Ouidah',
};

export const GalleryPage: React.FC = () => {
  const { t, mediaItems } = useApp();
  const [mediaTypeFilter, setMediaTypeFilter] = useState<MediaType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<MediaCategory | 'all'>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const availableYears = useMemo(() => {
    return Array.from(new Set(mediaItems.map((m) => m.editionYear))).sort((a, b) =>
      b.localeCompare(a),
    );
  }, [mediaItems]);

  const filtered = useMemo(() => {
    return mediaItems.filter((item) => {
      if (mediaTypeFilter !== 'all' && item.mediaType !== mediaTypeFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (yearFilter !== 'all' && item.editionYear !== yearFilter) return false;
      return true;
    });
  }, [mediaItems, mediaTypeFilter, categoryFilter, yearFilter]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && filtered.length > 1) {
          setLightboxItem(filtered[(idx + 1) % filtered.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && filtered.length > 1) {
          setLightboxItem(filtered[(idx - 1 + filtered.length) % filtered.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, filtered]);

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Photothèque & Vidéos"
        title="Galerie des Vodun Days"
        description="Un regard visuel et épuré sur les cérémonies, danses, concerts et lieux emblématiques de Ouidah."
        breadcrumb={t.nav.gallery}
      />

      {/* Minimal harmonized filter bar */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5E3DC] rounded-full self-start">
              {(
                [
                  ['all', 'Tout'],
                  ['photo', 'Photos'],
                  ['video', 'Vidéos'],
                ] as [MediaType | 'all', string][]
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMediaTypeFilter(val)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mediaTypeFilter === val
                      ? 'bg-[#0A2E1C] text-white'
                      : 'text-[#5A625B] hover:text-[#0A2E1C]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(Object.keys(MEDIA_CAT_LABELS) as (MediaCategory | 'all')[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#B8292F] text-white'
                      : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                  }`}
                >
                  {MEDIA_CAT_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E3DC]/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A625B]">
                Année
              </span>
              <button
                type="button"
                onClick={() => setYearFilter('all')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  yearFilter === 'all'
                    ? 'bg-[#0A6836] text-white'
                    : 'text-[#5A625B] hover:text-[#0A2E1C]'
                }`}
              >
                Toutes
              </button>
              {availableYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`px-3 py-1 rounded-full text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                    yearFilter === yr
                      ? 'bg-[#0A6836] text-white'
                      : 'text-[#5A625B] hover:text-[#0A2E1C]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>

            <span className="text-xs text-[#5A625B] tabular-nums">
              {filtered.length} média{filtered.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </section>

      {/* Lightweight photo-forward grid — no heavy text boxes */}
      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-12 text-center text-sm text-[#5A625B]">
              Aucune ressource ne correspond à cette sélection.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filtered.map((item, idx) => (
                <Reveal key={item.id} variant="scale" delay={(idx % 4) * 50}>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={item.title}
                    className="group relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#0A2E1C] cursor-pointer block focus-visible:ring-2 focus-visible:ring-[#B8292F]"
                  >
                    <SafeImage
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {item.mediaType === 'video' && (
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-[#B8292F]/95 text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                          <i className="fa-solid fa-play text-sm ml-0.5" aria-hidden="true" />
                        </div>
                        {item.duration && (
                          <span className="absolute bottom-2.5 right-2.5 bg-black/65 text-white text-[11px] font-medium px-2 py-0.5 rounded-full tabular-nums">
                            {item.duration}
                          </span>
                        )}
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300"
                      aria-hidden="true"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Clean Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#071F13]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#0A2E1C] text-white rounded-2xl max-w-4xl w-full overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black aspect-[16/10] max-h-[70vh] flex items-center justify-center">
              <SafeImage
                src={lightboxItem.thumbnailUrl || lightboxItem.url}
                alt={lightboxItem.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                aria-label={t.nav.close}
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#B8292F] text-white hover:bg-[#962025] flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
              </button>

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Média précédent"
                    onClick={() => {
                      const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(filtered[(idx - 1 + filtered.length) % filtered.length]);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 text-white hover:bg-[#B8292F] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-chevron-left text-xs" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Média suivant"
                    onClick={() => {
                      const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(filtered[(idx + 1) % filtered.length]);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 text-white hover:bg-[#B8292F] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-chevron-right text-xs" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5B71A]">
                  {MEDIA_CAT_LABELS[lightboxItem.category]} · {lightboxItem.editionYear}
                </p>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  {lightboxItem.title}
                </h3>
              </div>

              {lightboxItem.mediaType === 'video' && lightboxItem.url && (
                <a
                  href={lightboxItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B71A] text-[#0A2E1C] text-xs font-bold hover:bg-white transition-colors shrink-0 self-start sm:self-auto"
                >
                  <i className="fa-solid fa-play text-[10px]" aria-hidden="true" />
                  <span>Voir la vidéo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
