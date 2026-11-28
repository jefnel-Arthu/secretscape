import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
  Headphones,
  Sparkles,
  Shield,
  Heart,
} from 'lucide-react';
import { AGENCY_CONTACT, FORMSPREE_ENDPOINT } from '../data/contact';
import { useLanguage } from '../i18n/LanguageContext';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  city: '',
  subject: '',
  arrivalDate: '',
  tripDuration: '',
  adults: '',
  children: '',
  budget: '',
  tripType: '',
  accommodation: '',
  transport: '',
  guide: '',
  foodPreferences: '',
  message: '',
};

export const ContactView: React.FC = () => {
  const { tx } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      // silencieux
    }
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      // silencieux
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  const inputBase =
    'w-full bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 transition-all duration-200';

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-850 to-stone-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/8 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-amber-400/6 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/4 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/25 rounded-full px-4 py-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-300 text-xs font-semibold tracking-wide uppercase">Contact</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-stone-100 leading-tight">
              {tx('Parlons de votre voyage')}
            </h1>

            <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
              {tx('Repondez-nous avec les details de votre projet et un membre de notre equipe vous recontacte sous 24 heures.')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <span className="inline-flex items-center gap-2 bg-stone-800/80 border border-stone-700/50 rounded-full px-4 py-2 text-xs text-stone-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {tx('Reponse sous 24h')}
              </span>
              <span className="inline-flex items-center gap-2 bg-stone-800/80 border border-stone-700/50 rounded-full px-4 py-2 text-xs text-stone-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {tx('Conseils gratuits')}
              </span>
              <span className="inline-flex items-center gap-2 bg-stone-800/80 border border-stone-700/50 rounded-full px-4 py-2 text-xs text-stone-300">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                {tx('Sur mesure')}
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {submitted ? (
          /* Success State */
          <div className="max-w-xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-10 text-center space-y-6">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
              </div>

              <div className="relative space-y-2">
                <h2 className="font-display font-bold text-2xl text-stone-900">
                  {tx('Message bien recu !')}
                </h2>
                <p className="text-stone-500 text-sm max-w-sm mx-auto">
                  {tx('Merci')} {tx(form.name || 'pour votre message')}. {tx('Nous avons bien note votre demande et nous reviendrons vers vous tres vite.')}
                </p>
              </div>

              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={resetForm}
                  className="bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                  {tx('Envoyer un autre message')}
                </button>
                <button
                  onClick={resetForm}
                  className="bg-white hover:bg-stone-50 text-stone-600 border border-stone-200 font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                  {tx('Nous appeler directement')}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Form + Sidebar */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="space-y-5">
              {/* Contact Info Card */}
              <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-gradient-to-br from-stone-50 via-white to-amber-50/30 p-6 space-y-5">
                <div className="absolute -top-8 -right-8 w-28 h-28 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                    <Headphones className="w-6 h-6 text-amber-600" />
                  </div>
                  <h2 className="font-display font-bold text-base text-stone-900">{tx('Nos coordonnees')}</h2>
                  <p className="text-stone-400 text-xs mt-1">{tx('Une equipe dediee, toujours disponible')}</p>
                </div>

                <div className="relative space-y-3.5">
                  <a
                    href={`tel:${AGENCY_CONTACT.phone.replace(/\s/g, '')}`}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Phone className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400">{tx('Telephone')}</p>
                      <p className="text-sm font-semibold text-stone-800 group-hover:text-amber-700 transition-colors">
                        {tx(AGENCY_CONTACT.phone)}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${AGENCY_CONTACT.email}`}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Mail className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400">Email</p>
                      <p className="text-sm font-semibold text-stone-800 group-hover:text-amber-700 transition-colors">
                        {tx(AGENCY_CONTACT.email)}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400">{tx('Adresse')}</p>
                      <p className="text-sm font-semibold text-stone-800">{tx(AGENCY_CONTACT.address)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400">{tx('Horaires')}</p>
                      <p className="text-sm font-semibold text-stone-800">{tx(AGENCY_CONTACT.hours)}</p>
                    </div>
                  </div>
                </div>

                <div className="relative pt-3 border-t border-stone-100">
                  <a
                    href={`tel:${AGENCY_CONTACT.phone.replace(/\s/g, '')}`}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200"
                  >
                    <Phone className="w-4 h-4" />
                    {tx('Appeler maintenant')}
                  </a>
                </div>
              </div>

              {/* Pourquoi nous ecrire */}
              <div className="relative overflow-hidden rounded-2xl border border-amber-200/60 bg-gradient-to-br from-amber-50 via-amber-50/80 to-orange-50/40 p-6 space-y-3">
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative flex items-center gap-2">
                  <Heart className="w-4 h-4 text-amber-600" />
                  <p className="font-display font-bold text-sm text-stone-900">{tx('Pourquoi nous ecrire ?')}</p>
                </div>
                <p className="relative text-xs text-stone-600 leading-relaxed">
                  {tx('Reservations, circuits personnalises, conseils de voyage ou tout autre besoin : un membre de notre equipe vous repond en personne, avec des recommandations adaptees a votre projet.')}
                </p>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-6"
            >
              {/* Section: Informations personnelles */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-stone-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-stone-900">
                      {tx('Vos informations')}
                    </h3>
                    <p className="text-xs text-stone-400">{tx('Coordinateurs et sujet')}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Nom complet *')}
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={tx('Votre nom et prenom')}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Telephone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+229 ..."
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Email *')}
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="vous@exemple.com"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Ville')}
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder={tx('Cotonou, Ouidah...')}
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    {tx('Sujet *')}
                  </label>
                  <select
                    required
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    <option value="" disabled>
                      {tx('Choisissez un sujet')}
                    </option>
                    <option>{tx("Reservation d'un service")}</option>
                    <option>{tx('Demande de voyage / circuit')}</option>
                    <option>{tx('Circuit ou excursion')}</option>
                    <option>{tx('Hebergement')}</option>
                    <option>{tx('Transport')}</option>
                    <option>{tx('Autre demande')}</option>
                  </select>
                </div>
              </div>

              {/* Section: Details du voyage */}
              <div className="border-t border-stone-100 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-stone-900">
                      {tx('Details de votre voyage')}
                    </h3>
                    <p className="text-xs text-stone-400">{tx('Optionnel mais tres utile')}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx("Date d'arrivee")}
                    </label>
                    <input
                      type="date"
                      name="arrivalDate"
                      value={form.arrivalDate}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Duree du sejour')}
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="tripDuration"
                      value={form.tripDuration}
                      onChange={handleChange}
                      placeholder={tx('Nombre de jours')}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx("Nombre d'adultes")}
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="adults"
                      value={form.adults}
                      onChange={handleChange}
                      placeholder={tx('Ex. 2')}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx("Nombre d'enfants")}
                    </label>
                    <input
                      type="number"
                      min="0"
                      name="children"
                      value={form.children}
                      onChange={handleChange}
                      placeholder={tx('Ex. 1')}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Budget indicatif (FCFA)')}
                    </label>
                    <input
                      type="text"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      placeholder={tx('Ex. 200 000')}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Type de voyage')}
                    </label>
                    <select
                      name="tripType"
                      value={form.tripType}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      <option value="">{tx('Choisir...')}</option>
                      <option>{tx('Detente')}</option>
                      <option>{tx('Culture & histoire')}</option>
                      <option>{tx('Nature & decouverte')}</option>
                      <option>{tx('Spiritualite')}</option>
                      <option>{tx('Gastronomie')}</option>
                      <option>{tx('Affaires')}</option>
                      <option>{tx('Autre')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Hebergement souhaite')}
                    </label>
                    <select
                      name="accommodation"
                      value={form.accommodation}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      <option value="">{tx('Choisir...')}</option>
                      <option>{tx('Hotel')}</option>
                      <option>{tx('Ecolodge')}</option>
                      <option>{tx("Chez l'habitant")}</option>
                      <option>{tx('Peu importe')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Transport')}
                    </label>
                    <select
                      name="transport"
                      value={form.transport}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      <option value="">{tx('Choisir...')}</option>
                      <option>{tx('Gozem')}</option>
                      <option>{tx('Yango')}</option>
                      <option>{tx('Pas besoin')}</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      {tx('Guide local')}
                    </label>
                    <select
                      name="guide"
                      value={form.guide}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      <option value="">{tx('Choisir...')}</option>
                      <option>{tx('Oui, je veux un guide')}</option>
                      <option>{tx('Non, je prefere en autonomie')}</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    {tx('Preferences alimentaires ou besoins particuliers')}
                  </label>
                  <input
                    type="text"
                    name="foodPreferences"
                    value={form.foodPreferences}
                    onChange={handleChange}
                    placeholder={tx('Vegetarien, allergie, accessibilite...')}
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="border-t border-stone-100 pt-6">
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  {tx('Message *')}
                </label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder={tx('Decrivez votre besoin, vos envies, votre budget approximatif...')}
                  className={`${inputBase} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-stone-400">
                  {tx('* champs obligatoires. Vos donnees ne sont jamais partagees.')}
                </p>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-8 py-3.5 rounded-xl text-sm flex items-center gap-2 transition-all duration-200 shadow-sm shadow-amber-500/20 hover:shadow-md hover:shadow-amber-500/30 shrink-0"
                >
                  <Send className="w-4 h-4" />
                  {tx('Envoyer le message')}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
