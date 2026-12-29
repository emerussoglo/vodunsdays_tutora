import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { OFFICIAL_PROGRAM_PDF, OFFICIAL_TARIFFS } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export const PracticalPage: React.FC = () => {
  const { t, navigate } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "L'accès aux manifestations des Vodun Days 2027 est-il gratuit ?",
      a: "Oui ! Les Vodun Days 2027 (du 2 au 9 janvier 2027) sont gratuits et ouverts pour tous sur les Places, au Village des festivités, dans les couvents Mami-Dan et Sakpata ainsi que pour l'accès général aux spectacles à l'Arène. Seuls le Temple des Pythons (2 000 FCFA) et les places VIP optionnelles à l'Arène (10 000 ou 20 000 FCFA sur boutique.vodundays.bj) sont payants.",
    },
    {
      q: 'Comment rejoindre Ouidah depuis Cotonou ou l’aéroport international ?',
      a: "Ouidah se situe à environ 40 km à l'ouest de Cotonou via la route côtière (RNIE1 / Route des Pêches). Le trajet dure 45 à 60 minutes selon la circulation.",
    },
    {
      q: 'Peut-on photographier ou filmer toutes les cérémonies ?',
      a: "Certaines cérémonies et espaces sacrés obéissent à des règles strictes de respect et de discrétion. Veuillez suivre les indications des médiateurs, des guides locaux et des dignitaires.",
    },
    {
      q: 'Quand réserver son hébergement à Ouidah ?',
      a: "En raison de la forte affluence durant les 8 jours (02 – 09 janvier 2027), réservez votre hôtel, maison d'hôtes ou lodge plusieurs semaines à l'avance.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Préparer votre séjour · 02 – 09 janvier 2027"
        title="Informations pratiques & Tarifs"
        description="Conditions d’accès officielles, billetterie VIP, déplacements depuis Cotonou, hébergement et conseils aux visiteurs."
        breadcrumb={t.nav.practical}
      />

      {/* Access & Pricing Summary */}
      <section className="py-12 bg-[#F9EFEF] border-b border-[#B8292F]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Reveal>
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-6 h-full">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A6836] mb-2">
                Accès libre
              </p>
              <h2 className="font-display text-xl font-bold text-[#0A2E1C] mb-1.5">
                {OFFICIAL_TARIFFS.generalAccess.title}
              </h2>
              <p className="text-xs text-[#5A625B] leading-relaxed">
                {OFFICIAL_TARIFFS.generalAccess.details}
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-6 h-full">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A780C] mb-2">
                2 000 FCFA
              </p>
              <h2 className="font-display text-xl font-bold text-[#0A2E1C] mb-1.5">
                {OFFICIAL_TARIFFS.templePythons.title}
              </h2>
              <p className="text-xs text-[#5A625B] leading-relaxed">
                {OFFICIAL_TARIFFS.templePythons.hours}. {OFFICIAL_TARIFFS.templePythons.details}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="bg-white border border-[#B8292F]/25 rounded-2xl p-6 flex flex-col justify-between gap-3 h-full">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8292F] mb-2">
                  VIP · 10 000 / 20 000 FCFA
                </p>
                <h2 className="font-display text-xl font-bold text-[#0A2E1C] mb-1.5">
                  Places VIP à l’Arène
                </h2>
                <p className="text-xs text-[#5A625B] leading-relaxed">
                  Réservez vos places VIP pour les 7 spectacles à l’Arène sur la boutique officielle.
                </p>
              </div>
              <a
                href={OFFICIAL_TARIFFS.vipArena.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8292F] hover:underline"
              >
                <span>boutique.vodundays.bj</span>
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 Structured Practical Sub-sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-7 space-y-4 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#0A6836] flex items-center justify-center">
                <i className="fa-solid fa-route text-base" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0A2E1C]">Accès et déplacements</h2>
              <ul className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">Depuis Cotonou :</strong> environ 40 km par la
                    route côtière (RNIE1 ou Route des Pêches).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">Arrivée internationale :</strong> Aéroport
                    international Cardinal Bernardin Gantin de Cotonou (COO).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">Sur place :</strong> les Places, Couvents,
                    l’Arène et le Village se répartissent entre le centre historique et le littoral.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-7 space-y-4 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#F9EFEF] text-[#B8292F] flex items-center justify-center">
                <i className="fa-solid fa-bed text-base" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0A2E1C]">Hébergement</h2>
              <ul className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">À Ouidah :</strong> hôtels de bord de mer,
                    auberges patrimoniales, lodges et maisons d’hôtes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">Alternative proche :</strong> grande capacité
                    hôtelière à Cotonou et sur le littoral (Fidjrossè, Route des Pêches).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A2E1C]">Conseil :</strong> réservez plusieurs semaines
                    avant le 2 janvier 2027.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-[#FAF9F6] border border-[#E5E3DC] rounded-2xl p-7 space-y-4 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#FAF4DF] text-[#0A2E1C] flex items-center justify-center">
                <i className="fa-solid fa-circle-question text-base" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0A2E1C]">Conseils aux visiteurs</h2>
              <ul className="space-y-3 text-sm text-[#5A625B] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    Prévoyez des vêtements légers, de l’eau et une protection solaire.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    Respectez les consignes des médiateurs et dignitaires dans les couvents.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-check text-[#0A6836] mt-1 shrink-0 text-xs" aria-hidden="true" />
                  <span>
                    Téléchargez le PDF officiel 2027 pour consulter les horaires hors ligne.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="bg-[#EEF4F0] border border-[#E5E3DC] rounded-2xl p-7 space-y-4 h-full">
              <div className="w-10 h-10 rounded-xl bg-white text-[#B8292F] flex items-center justify-center">
                <i className="fa-solid fa-compass text-base" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0A2E1C]">Repères officiels</h2>
              <div className="space-y-2.5 text-sm pt-1">
                <div className="flex items-center gap-2.5 text-[#191D1A]">
                  <i className="fa-solid fa-globe text-[#0A6836] w-4" aria-hidden="true" />
                  <span>Site officiel : </span>
                  <a
                    href="https://vodundays.bj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A6836] font-semibold underline"
                  >
                    vodundays.bj
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#191D1A]">
                  <i className="fa-solid fa-ticket text-[#B8292F] w-4" aria-hidden="true" />
                  <span>Billetterie VIP : </span>
                  <a
                    href="https://boutique.vodundays.bj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B8292F] font-semibold underline"
                  >
                    boutique.vodundays.bj
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#191D1A]">
                  <i className="fa-solid fa-location-dot text-[#0A6836] w-4" aria-hidden="true" />
                  <span>Ouidah, Département de l’Atlantique, Bénin</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={OFFICIAL_PROGRAM_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B8292F] text-white text-xs font-semibold hover:bg-[#962025] transition-colors"
                >
                  <i className="fa-solid fa-file-pdf text-xs" aria-hidden="true" />
                  <span>Programme PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A2E1C] text-white text-xs font-semibold hover:bg-[#0A6836] transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-envelope text-xs" aria-hidden="true" />
                  <span>Contact</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-[#FAF9F6] border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
              Questions fréquentes
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0A2E1C]">
              Préparer sa participation
            </h2>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={faq.q} delay={idx * 40}>
                  <div className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF9F6] transition-colors"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#0A2E1C]">
                        {faq.q}
                      </span>
                      <i
                        className={`fa-solid fa-chevron-down text-xs text-[#B8292F] transition-transform duration-150 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm text-[#5A625B] leading-relaxed border-t border-[#E5E3DC]/70">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
