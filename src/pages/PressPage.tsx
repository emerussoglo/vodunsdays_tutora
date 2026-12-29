import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useApp } from '../context/AppContext';
import { FIELD_LIMITS, PressDocType, PressDocument } from '../types/content';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

const DOC_TYPE_LABELS: Record<PressDocType, string> = {
  programme: 'Programme officiel',
  communique: 'Communiqué',
  dossier: 'Dossier de presse',
  kit_photo: 'Kit photo',
  accreditation: 'Accréditation',
};

export const PressPage: React.FC = () => {
  const { t, pressDocs, mediaItems, articles, navigate } = useApp();
  const [filterType, setFilterType] = useState<PressDocType | 'all'>('all');

  const [name, setName] = useState('');
  const [mediaOutlet, setMediaOutlet] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const communiques = articles.filter((a) => a.category === 'communique');
  const pressPhotos = mediaItems.filter((m) => m.mediaType === 'photo').slice(0, 4);
  const filteredDocs =
    filterType === 'all' ? pressDocs : pressDocs.filter((d) => d.docType === filterType);

  const handleDownloadDoc = (docItem: PressDocument) => {
    if (
      docItem.downloadUrl &&
      (docItem.downloadUrl.startsWith('http') || docItem.downloadUrl.startsWith('/assets/'))
    ) {
      const a = document.createElement('a');
      a.href = docItem.downloadUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.download = docItem.downloadUrl.split('/').pop() || 'vodun-days-document.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }

    const content = [
      'VODUN DAYS — OUIDAH, RÉPUBLIQUE DU BÉNIN (02 – 09 JANVIER 2027)',
      '================================================================',
      `Document : ${docItem.title}`,
      `Catégorie : ${DOC_TYPE_LABELS[docItem.docType]}`,
      `Date : ${docItem.publishedDate}`,
      '----------------------------------------------------------------',
      '',
      docItem.summary,
      '',
      'Site officiel de référence : https://vodundays.bj/',
      'Billetterie VIP Arène : https://boutique.vodundays.bj',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${docItem.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handlePressRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOutlet = mediaOutlet.trim();
    const subject = trimmedOutlet
      ? `Demande presse — ${trimmedOutlet}`
      : 'Pré-demande accréditation presse';
    const trimmedMessage = details.trim();

    if (trimmedName.length < FIELD_LIMITS.contact.nameMin) {
      setFeedback({ type: 'error', text: 'Veuillez indiquer votre nom complet.' });
      return;
    }
    if (!FIELD_LIMITS.contact.emailPattern.test(trimmedEmail)) {
      setFeedback({ type: 'error', text: 'Veuillez saisir une adresse électronique valide.' });
      return;
    }
    if (trimmedMessage.length < FIELD_LIMITS.contact.messageMin) {
      setFeedback({
        type: 'error',
        text: 'Veuillez préciser votre demande (minimum 10 caractères).',
      });
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'contactMessages'), {
        name: trimmedName.slice(0, FIELD_LIMITS.contact.nameMax),
        email: trimmedEmail.slice(0, FIELD_LIMITS.contact.emailMax),
        subject: subject.slice(0, FIELD_LIMITS.contact.subjectMax),
        category: 'presse',
        message: trimmedMessage.slice(0, FIELD_LIMITS.contact.messageMax),
        status: 'nouveau',
        createdAt: serverTimestamp(),
      });
      setName('');
      setMediaOutlet('');
      setEmail('');
      setDetails('');
      setFeedback({
        type: 'success',
        text: 'Merci ! Votre demande presse a bien été enregistrée.',
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'contactMessages');
      } catch {
        setFeedback({
          type: 'error',
          text: "Impossible d'enregistrer votre demande pour le moment. Veuillez réessayer.",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Ressources professionnelles et médias"
        title="Espace presse"
        description="Téléchargez le programme officiel 2027 (PDF), consultez les communiqués et adressez vos demandes d’accréditation."
        breadcrumb={t.nav.press}
      />

      <section className="py-14 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                  01 — Ressources téléchargeables
                </p>
                <h2 className="font-display text-3xl font-bold text-[#0A2E1C]">
                  Documents &amp; dossiers médias
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['all', 'programme', 'dossier', 'communique', 'accreditation'] as (
                  | PressDocType
                  | 'all'
                )[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilterType(type)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      filterType === type
                        ? 'bg-[#B8292F] text-white'
                        : 'bg-white text-[#5A625B] border border-[#E5E3DC] hover:border-[#0A2E1C] hover:text-[#0A2E1C]'
                    }`}
                  >
                    {type === 'all' ? 'Tout' : DOC_TYPE_LABELS[type]}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredDocs.map((docItem, idx) => (
                <Reveal key={docItem.id} delay={(idx % 2) * 60}>
                  <div
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-5 border h-full ${
                      docItem.official
                        ? 'bg-[#F9EFEF] border-[#B8292F]/25'
                        : 'bg-white border-[#E5E3DC]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A625B] mb-2">
                        <span className={docItem.official ? 'text-[#B8292F]' : 'text-[#0A6836]'}>
                          {DOC_TYPE_LABELS[docItem.docType]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{docItem.publishedDate}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0A2E1C] mb-2">
                        {docItem.title}
                      </h3>
                      <p className="text-sm text-[#5A625B] leading-relaxed">{docItem.summary}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#E5E3DC]">
                      <span className="text-xs font-medium text-[#5A625B]">
                        {docItem.fileFormat} · {docItem.fileSize}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDownloadDoc(docItem)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-semibold transition-colors cursor-pointer ${
                          docItem.official
                            ? 'bg-[#B8292F] hover:bg-[#962025]'
                            : 'bg-[#0A2E1C] hover:bg-[#0A6836]'
                        }`}
                      >
                        <i className="fa-solid fa-download text-[10px]" aria-hidden="true" />
                        <span>{t.common.download}</span>
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {communiques.length > 0 && (
            <Reveal className="pt-10 border-t border-[#E5E3DC]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A6836] mb-2">
                02 — Fil presse
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2E1C] mb-6">
                Derniers communiqués
              </h2>
              <div className="divide-y divide-[#E5E3DC] border-y border-[#E5E3DC] bg-white rounded-2xl overflow-hidden">
                {communiques.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => navigate('news', { articleId: c.id })}
                    className="w-full py-5 px-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B8292F] mb-1">
                        Communiqué · {c.publishedDate}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#0A2E1C]">{c.title}</h3>
                      <p className="text-sm text-[#5A625B] mt-1">{c.excerpt}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#0A6836] whitespace-nowrap shrink-0">
                      Lire <i className="fa-solid fa-arrow-right ml-1" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>
          )}

          {/* Photothèque presse — épurée */}
          <div className="pt-10 border-t border-[#E5E3DC]">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8292F] mb-2">
                  03 — Sélection visuelle
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2E1C]">
                  Aperçu de la galerie
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('gallery')}
                className="text-sm font-semibold text-[#0A6836] hover:underline cursor-pointer self-start sm:self-auto"
              >
                Ouvrir la galerie{' '}
                <i className="fa-solid fa-arrow-right text-xs ml-1" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {pressPhotos.map((photo, idx) => (
                <Reveal key={photo.id} variant="scale" delay={idx * 50}>
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    aria-label={photo.title}
                    className="rounded-xl overflow-hidden cursor-pointer group aspect-[4/3] w-full bg-[#0A2E1C] block"
                  >
                    <SafeImage
                      src={photo.thumbnailUrl || photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Demande professionnelle / Accréditation */}
          <div className="pt-10 border-t border-[#E5E3DC] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal variant="left" className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A6836]">
                04 — Demandes médias
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0A2E1C]">
                Pré-demande d’accréditation
              </h2>
              <p className="text-sm text-[#5A625B] leading-relaxed">
                Journalistes, photographes et équipes audiovisuelles : transmettez vos coordonnées et
                besoins de reportage à Ouidah.
              </p>
              <div className="bg-[#EEF4F0] border border-[#E5E3DC] rounded-2xl p-5 text-xs text-[#191D1A]/85 space-y-1.5 leading-relaxed">
                <p className="font-semibold text-[#0A6836]">Couverture médias — Édition 2027</p>
                <p>
                  Retrouvez également les informations officielles sur{' '}
                  <a
                    href="https://vodundays.bj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-[#0A6836]"
                  >
                    vodundays.bj
                  </a>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-7">
              <form
                onSubmit={handlePressRequest}
                className="bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="press-name" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                      Nom et prénom *
                    </label>
                    <input
                      id="press-name"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.contact.nameMax}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Marc Mensah"
                      className="w-full bg-[#FAF9F6] border border-[#E5E3DC] focus:border-[#0A2E1C] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="press-outlet" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                      Média / Rédaction
                    </label>
                    <input
                      id="press-outlet"
                      type="text"
                      maxLength={100}
                      value={mediaOutlet}
                      onChange={(e) => setMediaOutlet(e.target.value)}
                      placeholder="Ex. Revue Culturelle"
                      className="w-full bg-[#FAF9F6] border border-[#E5E3DC] focus:border-[#0A2E1C] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="press-email" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Adresse électronique *
                  </label>
                  <input
                    id="press-email"
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.contact.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@media.bj"
                    className="w-full bg-[#FAF9F6] border border-[#E5E3DC] focus:border-[#0A2E1C] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="press-details" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Objet de la demande *
                  </label>
                  <textarea
                    id="press-details"
                    rows={4}
                    required
                    maxLength={FIELD_LIMITS.contact.messageMax}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Dates de présence envisagées, type de support et besoins éditoriaux…"
                    className="w-full bg-[#FAF9F6] border border-[#E5E3DC] focus:border-[#0A2E1C] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>

                {feedback && (
                  <div
                    role="alert"
                    className={`p-3.5 rounded-xl text-xs font-medium flex items-start gap-2 ${
                      feedback.type === 'success'
                        ? 'bg-[#EEF4F0] text-[#0A6836] border border-[#0A6836]/20'
                        : 'bg-[#F9EFEF] text-[#B8292F] border border-[#B8292F]/20'
                    }`}
                  >
                    <i
                      className={`fa-solid ${
                        feedback.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'
                      } mt-0.5`}
                      aria-hidden="true"
                    />
                    <span>{feedback.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B8292F] text-white text-sm font-semibold hover:bg-[#962025] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
                  <span>{submitting ? 'Envoi en cours…' : 'Envoyer la demande'}</span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
