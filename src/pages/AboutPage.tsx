import React from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  const { navigate, t } = useApp();

  const objectives = [
    {
      num: '01',
      title: 'Valoriser le patrimoine culturel Vodun',
      text: "Offrir une présentation fidèle, documentée et respectueuse des arts, des traditions, des récits et de la spiritualité Vodun du Bénin.",
      accent: 'text-[#B8292F]',
    },
    {
      num: '02',
      title: 'Faire rayonner la ville de Ouidah',
      text: "Accompagner la découverte de Ouidah comme destination culturelle, historique et touristique incontournable sur la côte atlantique béninoise.",
      accent: 'text-[#0A6836]',
    },
    {
      num: '03',
      title: 'Rassembler les publics du Bénin et du monde',
      text: "Faciliter la participation des festivaliers, des touristes internationaux, des chercheurs, des acteurs culturels et des professionnels des médias.",
      accent: 'text-[#B8292F]',
    },
    {
      num: '04',
      title: 'Conserver et transmettre la mémoire des éditions',
      text: "Structurer une médiathèque et des archives accessibles permettant de documenter durablement les expressions artistiques et les éditions successives.",
      accent: 'text-[#0A6836]',
    },
  ];

  const ouidahLandmarks = [
    {
      name: 'La Porte du Non-Retour & l’Arène',
      detail:
        "Monument mémoriel érigé sur le littoral atlantique, cœur symbolique des célébrations et des grands spectacles nocturnes de Ouidah.",
    },
    {
      name: 'Les Places historiques et la Forêt sacrée de Kpassè',
      detail:
        "Place Maro (Egungun et percussions), Esplanade du Fort Français (Zangbéto), Place Ninsouxwé (danses traditionnelles) et Forêt sacrée de Kpassè.",
    },
    {
      name: 'Les Couvents et le Temple des Pythons',
      detail:
        "Couvent Mami-Dan de Toligbé, Couvent Sakpata de Zoungbodji et Temple des Pythons, ouverts à la visite et à la médiation culturelle.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Présentation institutionnelle"
        title="À propos des Vodun Days"
        description="Une manifestation culturelle majeure organisée à Ouidah, République du Bénin, consacrée à la célébration des arts, de la culture et de la spiritualité Vodun."
        breadcrumb={t.nav.about}
      />

      <section className="py-16 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="left" className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F]">
              01 — Présentation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] leading-tight">
              Un rendez-vous culturel, artistique et spirituel au cœur du Bénin
            </h2>
            <p className="text-base text-[#191D1A]/85 leading-relaxed max-w-2xl">
              Les Vodun Days constituent une célébration internationale organisée à Ouidah. Du 2 au
              9 janvier 2027, la ville réunit cérémonies traditionnelles, sorties d’Egungun et de
              Zangbéto, visites de couvents, spectacles à l’Arène, concerts et animations au Village
              des festivités.
            </p>
            <p className="text-base text-[#5A625B] leading-relaxed max-w-2xl">
              Ouvert aux visiteurs nationaux, à la diaspora et aux publics internationaux,
              l’événement participe à la reconnaissance mondiale du patrimoine immatériel béninois.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('culture')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2E1C] text-white text-xs sm:text-sm font-semibold hover:bg-[#0A6836] transition-colors cursor-pointer"
              >
                <span>Explorer la culture Vodun</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('editions')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#B8292F] text-[#B8292F] text-xs sm:text-sm font-semibold hover:bg-[#F9EFEF] transition-colors cursor-pointer"
              >
                <span>Éditions précédentes</span>
              </button>
            </div>
          </Reveal>

          <Reveal variant="right" delay={80} className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white">
              <SafeImage
                src={ASSETS.vodunEgungunBeach}
                alt="Parure cérémonielle Egungun sur le littoral de Ouidah"
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <div className="p-4 text-xs text-[#5A625B]">
                Parure cérémonielle Egungun sur la plage de Ouidah — Vodun Days, Bénin.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#EEF4F0] border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A6836] mb-2">
              02 — Histoire et objectifs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] mb-3">
              Les ambitions de la manifestation
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {objectives.map((obj, idx) => (
              <Reveal key={obj.num} delay={(idx % 2) * 70}>
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E3DC] h-full">
                  <span className={`font-display text-sm font-bold tracking-widest ${obj.accent}`}>
                    {obj.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A2E1C] mt-2 mb-2.5">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-[#5A625B] leading-relaxed">{obj.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal variant="left" className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#FAF9F6]">
              <SafeImage
                src={ASSETS.porteNonRetour}
                alt="La Porte du Non-Retour sur la plage de Ouidah durant les Vodun Days"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 text-xs text-[#5A625B]">
                La Porte du Non-Retour sur la plage de Ouidah, à 40 km de Cotonou.
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={80} className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                03 — Ouidah &amp; patrimoine
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2E1C] mb-3">
                Une ville-mémoire tournée vers l’océan
              </h2>
            </div>

            <div className="divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">
              {ouidahLandmarks.map((spot) => (
                <div key={spot.name} className="py-4">
                  <h3 className="font-display text-lg font-bold text-[#0A2E1C] mb-1">
                    {spot.name}
                  </h3>
                  <p className="text-sm text-[#5A625B] leading-relaxed">{spot.detail}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0A2E1C]">
                  Vous préparez votre venue à Ouidah ?
                </h3>
                <p className="text-xs sm:text-sm text-[#5A625B] mt-0.5">
                  Consultez nos repères pratiques d’accès, tarifs et hébergement.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('practical')}
                className="px-5 py-2.5 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Infos pratiques
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
