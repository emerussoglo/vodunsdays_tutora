import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ARTIST_SHOWCASE, EDITION_ARCHIVES } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { PageRoute } from '../types/content';

interface SearchResult {
  id: string;
  section: string;
  title: string;
  snippet: string;
  route: PageRoute;
  articleId?: string;
}

const STATIC_SEARCH_INDEX: SearchResult[] = [
  {
    id: 'static-about',
    section: 'À propos',
    title: 'Présentation des Vodun Days et patrimoine de Ouidah',
    snippet:
      "Histoire, objectifs de la manifestation culturelle, Porte du Non-Retour et ville historique de Ouidah au Bénin.",
    route: 'about',
  },
  {
    id: 'static-culture',
    section: 'Culture Vodun',
    title: 'Traditions, Zangbéto, Egungun, couvents et savoir-faire',
    snippet:
      "Comprendre la spiritualité Vodun, les couvents Mami-Dan et Sakpata, le Temple des Pythons, les masques et danses.",
    route: 'culture',
  },
  {
    id: 'static-practical',
    section: 'Infos pratiques & Tarifs',
    title: 'Gratuité, Temple des Pythons (2 000 FCFA), VIP Arène (10 000 / 20 000 FCFA)',
    snippet:
      'Accès depuis Cotonou (40 km), hébergement à Ouidah, billetterie boutique.vodundays.bj et conseils aux visiteurs.',
    route: 'practical',
  },
];

export const SearchPage: React.FC = () => {
  const { t, searchQuery, setSearchQuery, programItems, articles, mediaItems, pressDocs, navigate } =
    useApp();

  const normalized = searchQuery.trim().toLowerCase();

  const results = useMemo<SearchResult[]>(() => {
    if (!normalized) return [];

    const all: SearchResult[] = [
      ...programItems.map((p) => ({
        id: `prog-${p.id}`,
        section: 'Programme 2027',
        title: p.title,
        snippet: `${p.dayFullLabel} · ${p.timeSlot} · ${p.location} — ${p.description}`,
        route: 'program' as PageRoute,
      })),
      ...ARTIST_SHOWCASE.map((a) => ({
        id: `artist-${a.id}`,
        section: 'Artistes & Concerts',
        title: a.name,
        snippet: `${a.role} — ${a.caption}`,
        route: 'activities' as PageRoute,
      })),
      ...articles.map((a) => ({
        id: `art-${a.id}`,
        section: 'Actualités',
        title: a.title,
        snippet: `${a.publishedDate} — ${a.excerpt}`,
        route: 'news' as PageRoute,
        articleId: a.id,
      })),
      ...mediaItems.map((m) => ({
        id: `media-${m.id}`,
        section: m.mediaType === 'video' ? 'Galerie Vidéos' : 'Galerie Photos',
        title: m.title,
        snippet: `Édition ${m.editionYear} — ${m.caption}`,
        route: 'gallery' as PageRoute,
      })),
      ...pressDocs.map((d) => ({
        id: `press-${d.id}`,
        section: 'Espace presse',
        title: d.title,
        snippet: `${d.publishedDate} — ${d.summary}`,
        route: 'press' as PageRoute,
      })),
      ...EDITION_ARCHIVES.map((e) => ({
        id: `ed-${e.year}`,
        section: 'Éditions passées',
        title: `Édition ${e.year} — ${e.theme}`,
        snippet: e.summary,
        route: 'editions' as PageRoute,
      })),
      ...STATIC_SEARCH_INDEX,
    ];

    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.snippet.toLowerCase().includes(normalized) ||
        item.section.toLowerCase().includes(normalized),
    );
  }, [normalized, programItems, articles, mediaItems, pressDocs]);

  const quickTerms = [
    'Arène',
    'Concerts',
    'Egungun',
    'Zangbéto',
    'Pythons',
    'Danses',
    '2026',
    'VIP',
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Recherche interne"
        title="Rechercher sur le site"
        description="Retrouvez rapidement un spectacle 2027, une édition passée (2019–2026), un couvent, une photo ou un document de presse."
        breadcrumb={t.nav.search}
      />

      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Search Bar */}
          <div className="space-y-3">
            <div className="relative">
              <i
                className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[#B8292F]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                autoFocus
                aria-label={t.nav.search}
                className="w-full bg-white border border-[#E5E3DC] focus:border-[#0A2E1C] rounded-full pl-11 pr-5 py-3.5 text-base text-[#191D1A] transition-colors outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A625B]">
              <span>Suggestions :</span>
              {quickTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-3 py-1 rounded-full bg-white border border-[#E5E3DC] text-[#0A2E1C] font-medium hover:bg-[#0A2E1C] hover:text-white hover:border-[#0A2E1C] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {!normalized ? (
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-10 text-center">
              <i className="fa-solid fa-magnifying-glass text-2xl text-[#0A6836] mb-3" aria-hidden="true" />
              <p className="text-sm text-[#5A625B]">
                Saisissez un mot-clé ci-dessus pour explorer l’ensemble des rubriques des Vodun Days.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-10 text-center space-y-2">
              <p className="font-display text-lg font-bold text-[#0A2E1C]">
                {t.common.noResults}
              </p>
              <p className="text-sm text-[#5A625B]">
                Essayez un autre terme comme « Arène », « Egungun », « Concerts », « VIP » ou « 2026 ».
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5A625B] tabular-nums">
                {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
              </p>
              <div className="divide-y divide-[#E5E3DC] border-y border-[#E5E3DC] bg-white rounded-2xl overflow-hidden">
                {results.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() =>
                      navigate(res.route, res.articleId ? { articleId: res.articleId } : undefined)
                    }
                    className="w-full py-5 px-6 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer block"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B8292F] mb-1">
                      {res.section}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#0A2E1C] mb-1">
                      {res.title}
                    </h2>
                    <p className="text-sm text-[#5A625B] line-clamp-2">{res.snippet}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
