import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useApp } from '../context/AppContext';
import { ContactCategory, FIELD_LIMITS } from '../types/content';
import { SOCIAL_LINKS } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const { t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<ContactCategory>('visiteur');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < FIELD_LIMITS.contact.nameMin) {
      nextErrors.name = 'Veuillez saisir votre nom (2 caractères minimum).';
    }
    if (!FIELD_LIMITS.contact.emailPattern.test(email.trim())) {
      nextErrors.email = 'Adresse électronique invalide.';
    }
    if (subject.trim().length < FIELD_LIMITS.contact.subjectMin) {
      nextErrors.subject = "Veuillez préciser l'objet de votre message.";
    }
    if (message.trim().length < FIELD_LIMITS.contact.messageMin) {
      nextErrors.message = 'Votre message doit contenir au moins 10 caractères.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'contactMessages'), {
        name: name.trim().slice(0, FIELD_LIMITS.contact.nameMax),
        email: email.trim().slice(0, FIELD_LIMITS.contact.emailMax),
        subject: subject.trim().slice(0, FIELD_LIMITS.contact.subjectMax),
        category,
        message: message.trim().slice(0, FIELD_LIMITS.contact.messageMax),
        status: 'nouveau',
        createdAt: serverTimestamp(),
      });

      setName('');
      setEmail('');
      setCategory('visiteur');
      setSubject('');
      setMessage('');
      setErrors({});
      setStatusMessage({
        type: 'success',
        text: 'Merci ! Votre message a bien été transmis.',
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'contactMessages');
      } catch {
        setStatusMessage({
          type: 'error',
          text: "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6]">
      <PageHeader
        kicker="Écrire à l’équipe"
        title="Contact et réseaux officiels"
        description="Une question sur le programme 2027, la visite à Ouidah ou la billetterie VIP ? Envoyez-nous un message."
        breadcrumb={t.nav.contact}
      />

      <section className="py-14 lg:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal variant="left" className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5E3DC] rounded-2xl p-7 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0A2E1C]">
                Coordonnées et repères
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-location-dot text-[#B8292F] mt-1 w-4" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2E1C]">Localisation</p>
                    <p className="text-[#5A625B]">Ouidah, Atlantique, République du Bénin</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-globe text-[#0A6836] mt-1 w-4" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2E1C]">Site officiel</p>
                    <a
                      href="https://vodundays.bj/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A6836] underline font-medium"
                    >
                      vodundays.bj
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-ticket text-[#B8292F] mt-1 w-4" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2E1C]">Billetterie VIP Arène</p>
                    <a
                      href="https://boutique.vodundays.bj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B8292F] underline font-medium"
                    >
                      boutique.vodundays.bj
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#EEF4F0] border border-[#E5E3DC] rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#0A2E1C]">
                Réseaux officiels
              </h2>
              <div className="space-y-2.5">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-white border border-[#E5E3DC] hover:border-[#0A2E1C] rounded-xl px-4 py-3 transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 text-sm font-semibold text-[#0A2E1C]">
                      <i className={`${s.icon} text-[#B8292F] w-4 text-center`} aria-hidden="true" />
                      <span>{s.name}</span>
                    </span>
                    <span className="text-xs text-[#5A625B]">{s.usage}</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2E1C]">
                  Envoyer un message
                </h2>
                <p className="text-sm text-[#5A625B] mt-1">
                  Les champs marqués d’un astérisque (*) sont obligatoires.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.contact.nameMax}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className={`w-full bg-[#FAF9F6] border focus:bg-white focus:border-[#0A2E1C] rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors ${
                      errors.name ? 'border-[#B8292F]' : 'border-[#E5E3DC]'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-[#B8292F] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Adresse électronique *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.contact.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className={`w-full bg-[#FAF9F6] border focus:bg-white focus:border-[#0A2E1C] rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors ${
                      errors.email ? 'border-[#B8292F]' : 'border-[#E5E3DC]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-[#B8292F] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-category" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Vous êtes *
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ContactCategory)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E3DC] focus:bg-white focus:border-[#0A2E1C] rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
                  >
                    <option value="visiteur">Visiteur / Touriste</option>
                    <option value="presse">Journaliste / Média</option>
                    <option value="partenaire">Acteur culturel / Partenaire</option>
                    <option value="autre">Chercheur / Étudiant / Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                    Objet *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.contact.subjectMax}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Sujet de votre demande"
                    className={`w-full bg-[#FAF9F6] border focus:bg-white focus:border-[#0A2E1C] rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors ${
                      errors.subject ? 'border-[#B8292F]' : 'border-[#E5E3DC]'
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-[#B8292F] mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0A2E1C] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  maxLength={FIELD_LIMITS.contact.messageMax}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Rédigez votre question ou message…"
                  className={`w-full bg-[#FAF9F6] border focus:bg-white focus:border-[#0A2E1C] rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.message ? 'border-[#B8292F]' : 'border-[#E5E3DC]'
                  }`}
                />
                {errors.message && <p className="text-xs text-[#B8292F] mt-1">{errors.message}</p>}
              </div>

              {statusMessage && (
                <div
                  role="alert"
                  className={`p-4 rounded-xl text-sm flex items-start gap-2.5 ${
                    statusMessage.type === 'success'
                      ? 'bg-[#EEF4F0] text-[#0A6836] border border-[#0A6836]/20'
                      : 'bg-[#F9EFEF] text-[#B8292F] border border-[#B8292F]/20'
                  }`}
                >
                  <i
                    className={`fa-solid ${
                      statusMessage.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'
                    } mt-0.5`}
                    aria-hidden="true"
                  />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B8292F] text-white text-sm font-semibold hover:bg-[#962025] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-envelope text-xs" aria-hidden="true" />
                <span>{submitting ? 'Envoi en cours…' : t.common.send}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
