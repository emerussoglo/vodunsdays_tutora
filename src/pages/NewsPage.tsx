import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArticleCategory } from '../types/content';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export const NewsPage: React.FC = () => {
  const { t, articles, selectedArticleId, setSelectedArticleId, navigate } = useApp();
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | 'all'>('all');

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) || null,
    [articles, selectedArticleId],
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') return articles;
    return articles.filter((a) => a.category === activeCategory);
  }, [articles, activeCategory]);

  if (selectedArticle) {
    return (
      <div className="bg-[#FAF9F6]">
        <PageHeader
          kicker={`${t.categories[selectedArticle.category]} · ${selectedArticle.publishedDate}`}
          title={selectedArticle.title}
          description={selectedArticle.excerpt}
          breadcrumb={t.nav.news}
        />

        <article className="py-14 bg-[#FAF9F6]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <button
              type="button"
              onClick={() => setSelectedArticleId(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8292F] hover:text-[#962025] cursor-pointer"
            >
              <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />
              <span>{t.common.backToList}</span>
            </button>

            <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white">
              <SafeImage
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full aspect-[16/9] object-cover object-top"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A625B] pb-5 border-b border-[#E5E3DC]">
              <span className="inline-flex items-center gap-1.5">
                <i className="fa-regular fa-calendar text-[#B8292F]" aria-hidden="true" />
                <span>{selectedArticle.publishedDate}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <i className="fa-regular fa-user text-[#0A6836]" aria-hidden="true" />
                <span>{selectedArticle.author}</span>
              </span>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#191D1A]/90 leading-[1.8] max-w-2xl">
              {selectedArticle.body.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedArticleId(null)}
                className="px-5 py-2 rounded-full border border-[#0A2E1C] text-[#0A2E1C] text-xs font-semibold hover:bg-[#0A2E1C] hover:text-white transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-arrow-left text-xs mr-2" aria-hidden="true" />
                Toutes les actualités
              </button>
              <button
                type="button"
                onClick={() => navigate('program')}
                className="text-sm font-semibold text-[#B8292F] hover:underline cursor-pointer"
              >
                Programme officiel 2027{' '}
                <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Annonces, articles et communiqués"
        title="Actualités des Vodun Days"
        description="Annonces officielles 2027, focus sur les spectacles à l’Arène, médiation dans les couvents et communiqués pratiques."
        breadcrumb={t.nav.news}
      />

      <section className="py-12 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#E5E3DC]">
            {(['all', 'annonce', 'article', 'communique'] as (ArticleCategory | 'all')[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#B8292F] text-white'
                      : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              ),
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-10 text-center text-sm text-[#5A625B]">
              Aucune publication dans cette catégorie pour le moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((art, idx) => (
                <Reveal key={art.id} delay={(idx % 3) * 60}>
                  <article
                    onClick={() => setSelectedArticleId(art.id)}
                    className="bg-white border border-[#E5E3DC] hover:border-[#0A2E1C]/40 rounded-2xl overflow-hidden flex flex-col h-full transition-colors cursor-pointer group"
                  >
                    <div className="aspect-[16/10] bg-[#EEF4F0] overflow-hidden">
                      <SafeImage
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A625B] mb-2">
                        <span className="text-[#B8292F]">{t.categories[art.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.publishedDate}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0A2E1C] group-hover:text-[#B8292F] transition-colors mb-2.5 leading-snug">
                        {art.title}
                      </h2>
                      <p className="text-sm text-[#5A625B] leading-relaxed line-clamp-3 mb-5 flex-1">
                        {art.excerpt}
                      </p>
                      <div className="pt-4 border-t border-[#E5E3DC] flex items-center justify-between text-xs">
                        <span className="text-[#5A625B] truncate max-w-[65%]">{art.author}</span>
                        <span className="font-semibold text-[#0A6836] inline-flex items-center gap-1">
                          <span>Lire</span>
                          <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
