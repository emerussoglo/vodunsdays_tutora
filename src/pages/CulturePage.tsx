import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

type CultureTab = 'presentation' | 'traditions' | 'expressions' | 'transmission';

export const CulturePage: React.FC = () => {
  const { navigate, t } = useApp();
  const [activeTab, setActiveTab] = useState<CultureTab>('presentation');

  const sections: Record<
    CultureTab,
    {
      label: string;
      kicker: string;
      title: string;
      intro: string;
      paragraphs: string[];
      image: string;
      caption: string;
      keyPoints: { title: string; detail: string }[];
    }
  > = {
    presentation: {
      label: 'Culture Vodun',
      kicker: '01 — Repères culturels',
      title: 'Une vision du monde enracinée dans le patrimoine béninois',
      intro:
        "Le Vodun constitue un ensemble riche de traditions spirituelles, philosophiques, artistiques et sociales profondément ancrées dans l’histoire du Bénin.",
      paragraphs: [
        "La culture Vodun repose sur la relation harmonieuse entre la communauté humaine, les ancêtres, les forces de la nature et le sacré.",
        "À Ouidah, ce patrimoine vivant irrigue la musique, la sculpture, le textile, la poésie orale et l’architecture des places et couvents.",
      ],
      image: ASSETS.porteNonRetour,
      caption: 'La Porte du Non-Retour et le rassemblement des Vodun Days à Ouidah.',
      keyPoints: [
        {
          title: 'Patrimoine vivant',
          detail: 'Une culture en perpétuelle transmission, portée par les communautés.',
        },
        {
          title: 'Dialogue artistique',
          detail: 'Source majeure des expressions musicales et chorégraphiques.',
        },
        {
          title: 'Rayonnement mondial',
          detail: 'Un héritage partagé avec les diasporas afro-descendantes.',
        },
      ],
    },
    traditions: {
      label: 'Couvents & Pratiques',
      kicker: '02 — Rites et couvents',
      title: 'Couvents, médiation culturelle et respect des protocoles',
      intro:
        'Les pratiques traditionnelles suivent des calendriers, des lieux et des codes transmis par les dignitaires et les gardiens des couvents.',
      paragraphs: [
        "Lors des Vodun Days 2027, des visites accompagnées par des médiateurs sont ouvertes au Couvent Mami-Dan de Toligbé, au Couvent Sakpata de Zoungbodji et au Temple des Pythons.",
        "Chaque lieu obéit à des règles précises d’hospitalité, de recueillement et de discrétion.",
      ],
      image: ASSETS.vodunZangbeto,
      caption: 'Sortie du gardien Zangbéto sur l’Esplanade du Fort Français.',
      keyPoints: [
        {
          title: 'Couvent Mami-Dan',
          detail: 'Visite et médiation de 10h à 18h30 à Toligbé.',
        },
        {
          title: 'Couvent Sakpata',
          detail: 'Découverte des traditions liées à la terre à Zoungbodji.',
        },
        {
          title: 'Temple des Pythons',
          detail: 'Ouvert de 8h à 19h (droit de visite : 2 000 FCFA).',
        },
      ],
    },
    expressions: {
      label: 'Egungun & Zangbéto',
      kicker: '03 — Arts vivants et parures',
      title: 'Masques, percussions et danses patrimoniales',
      intro:
        "Les expressions artistiques liées au Vodun offrent une richesse esthétique remarquable : polyrythmies, chants, danses et parures brodées de cauris.",
      paragraphs: [
        "Parmi les figures emblématiques figurent les sorties de Zangbéto en manteaux de raphia tourbillonnants et les parures brodées des Egungun honorant les ancêtres.",
        "Sur la Place Ninsouxwé, les danses Akonhoun, Adja et Agbotchébou répondent aux percussions Gbon et Gangan.",
      ],
      image: ASSETS.vodunOlobamandja,
      caption: 'Parure brodée d’un Egungun à Ouidah.',
      keyPoints: [
        {
          title: 'Zangbéto & Koku',
          detail: 'Gardiens traditionnels de la nuit et virtuosité chorégraphique.',
        },
        {
          title: 'Egungun',
          detail: 'Expressions masquées honorant la mémoire des ancêtres.',
        },
        {
          title: 'Danses & Percussions',
          detail: 'Akonhoun, Adja, Agbotchébou, tambours Gbon et Gangan.',
        },
      ],
    },
    transmission: {
      label: 'Savoir-faire',
      kicker: '04 — Parures et mémoire',
      title: 'Artisanat rituel, broderies de cauris et sauvegarde',
      intro:
        "La transmission patrimoniale passe autant par les gestes des artisans que par la documentation photographique des éditions.",
      paragraphs: [
        "L’assemblage des cauris, des perles de verre et des textiles d’appliqué perpétue une grammaire visuelle riche de symboles béninois.",
        "Ce portail met en lumière la vitalité créative de ce patrimoine auprès des nouvelles générations.",
      ],
      image: ASSETS.vodunMask,
      caption: 'Détail d’une parure cérémonielle brodée de cauris et de perles.',
      keyPoints: [
        {
          title: 'Broderie & cauris',
          detail: 'Savoir-faire mobilisant couturiers et brodeurs béninois.',
        },
        {
          title: 'Danses transmises',
          detail: 'Transmission intergénérationnelle des pas et chants.',
        },
        {
          title: 'Archives',
          detail: 'Conservation structurée des images et rétrospectives.',
        },
      ],
    },
  };

  const current = sections[activeTab];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Culture et patrimoine"
        title="Comprendre la culture Vodun"
        description="Repères culturels, couvents de Ouidah, figures Egungun et Zangbéto, danses traditionnelles et savoir-faire béninois."
        breadcrumb={t.nav.culture}
      />

      <div className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Thématiques culturelles">
            {(Object.keys(sections) as CultureTab[]).map((key) => {
              const item = sections[key];
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#B8292F] text-white'
                      : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="py-14 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal variant="left" className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                  {current.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] leading-tight mb-4">
                  {current.title}
                </h2>
                <p className="text-lg text-[#191D1A]/90 font-medium leading-relaxed max-w-2xl">
                  {current.intro}
                </p>
              </div>

              <div className="space-y-4 text-base text-[#5A625B] leading-relaxed max-w-2xl">
                {current.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {current.keyPoints.map((kp) => (
                  <div
                    key={kp.title}
                    className="bg-white border border-[#E5E3DC] rounded-2xl p-5"
                  >
                    <h3 className="font-display text-base font-bold text-[#0A2E1C] mb-1.5">
                      {kp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A625B] leading-relaxed">{kp.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white">
                <SafeImage
                  src={current.image}
                  alt={current.title}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
                <p className="p-4 text-xs text-[#5A625B] leading-relaxed">{current.caption}</p>
              </div>

              <div className="bg-[#0A2E1C] text-white rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-lg font-bold">
                  Découvrir ces expressions sur place
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Consultez le programme officiel 2027 à Ouidah ainsi que la galerie photo.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('program')}
                    className="px-4 py-2 rounded-full bg-[#E5B71A] text-[#0A2E1C] text-xs font-bold hover:bg-white transition-colors cursor-pointer"
                  >
                    Programme 2027
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    className="px-4 py-2 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors cursor-pointer"
                  >
                    Ouvrir la galerie
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
