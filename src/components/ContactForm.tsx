/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Award } from 'lucide-react';
import { TRANSLATIONS } from '../types';

interface ContactFormProps {
  lang: 'FR' | 'EN';
}

const CLAIREFONTAINE_INKS = [
  { name: 'Clairefontaine - Bleu Myosotis', value: '#1E40AF', nameFr: 'Bleu Myosotis (Bleu d\'Écolier)', nameEn: 'Forget-me-not Blue (Classic School Blue)' },
  { name: 'Clairefontaine - Violette Pensée', value: '#4b2e63', nameFr: 'Violette Pensée (Le Violet Traditionnel)', nameEn: 'Pansy Violet (Traditional Writing)' },
  { name: 'Clairefontaine - Rouge Opéra', value: '#a03040', nameFr: 'Rouge Opéra (Éclat Théâtral)', nameEn: 'Opera Red (Theatrical Crimson)' },
  { name: 'Clairefontaine - Vert Réséda', value: '#2e7d32', nameFr: 'Vert Réséda (Sauge Vosgienne)', nameEn: 'Reseda Green (Vosgian Sage)' },
  { name: 'Clairefontaine - Noir d\'Encre', value: '#1a1a1a', nameFr: 'Noir d\'Encre (Tradition Scribe)', nameEn: 'Ink Black (Traditional Scribe)' },
];

export default function ContactForm({ lang }: ContactFormProps) {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inkColor: CLAIREFONTAINE_INKS[1].value,
    message: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const selectedInk = CLAIREFONTAINE_INKS.find(ink => ink.value === formData.inkColor) || CLAIREFONTAINE_INKS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    // Simulate beautiful wax-sealing & mailing transport process back-stage
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
    }, 2800);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      inkColor: CLAIREFONTAINE_INKS[1].value,
      message: '',
    });
    setIsSent(false);
  };

  return (
    <section className="py-20 bg-claire-rose paper-grain relative border-b border-claire-sage">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center mb-12">
          <span className="font-calligraphy text-4xl text-claire-accent-gold block mb-2">
            La Correspondance
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-claire-charcoal tracking-tight uppercase">
            {t.contactTitle}
          </h2>
          <div className="w-24 h-[1.5px] bg-claire-blue mx-auto my-4"></div>
          <p className="font-serif text-claire-muted max-w-xl mx-auto italic">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start font-sans">
          
          {/* Form Area */}
          <div className="lg:col-span-8 bg-white border border-claire-sage rounded-xl p-6 md:p-8 shadow-md relative overflow-hidden vellum-card">
            
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  {/* Personal details line */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-claire-charcoal uppercase tracking-wider mb-2">
                        {t.contactFormName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={isSending}
                        placeholder="Jean BICHELBERGER"
                        className="w-full bg-white border border-claire-sage focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-2.5 px-4 rounded-sm text-sm text-claire-charcoal focus:outline-none transition-all duration-200"
                        id="contact-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-claire-charcoal uppercase tracking-wider mb-2">
                        {t.contactFormEmail} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={isSending}
                        placeholder="jean.bichel@vosges-post.fr"
                        className="w-full bg-white border border-claire-sage focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-2.5 px-4 rounded-sm text-sm text-claire-charcoal focus:outline-none transition-all duration-200"
                        id="contact-email"
                      />
                    </div>
                  </div>

                  {/* Subject & Ink row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-claire-charcoal uppercase tracking-wider mb-2">
                        {t.contactFormSubject}
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        disabled={isSending}
                        placeholder={lang === 'FR' ? "Coopération artistique, commande" : "Art cooperation, paper stock query"}
                        className="w-full bg-white border border-claire-sage focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-2.5 px-4 rounded-sm text-sm text-claire-charcoal focus:outline-none transition-all duration-200"
                        id="contact-subject"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-claire-charcoal uppercase tracking-wider mb-2">
                        {t.contactFormInk}
                      </label>
                      <div className="relative">
                        <select
                          value={formData.inkColor}
                          onChange={(e) => setFormData({ ...formData, inkColor: e.target.value })}
                          disabled={isSending}
                          className="w-full bg-white border border-claire-sage focus:border-claire-blue py-2.5 pl-10 pr-4 rounded-sm text-sm text-claire-charcoal focus:outline-none transition-all duration-200 appearance-none cursor-pointer"
                          id="contact-ink-select"
                        >
                          {CLAIREFONTAINE_INKS.map((ink) => (
                            <option key={ink.value} value={ink.value}>
                              {lang === 'FR' ? ink.nameFr : ink.nameEn}
                            </option>
                          ))}
                        </select>
                        <span 
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded-full border border-black/10 shadow-sm"
                          style={{ backgroundColor: formData.inkColor }}
                        ></span>
                      </div>
                    </div>
                  </div>

                  {/* Virtual Seyes writing sheet */}
                  <div>
                    <label className="block text-xs font-bold text-claire-charcoal uppercase tracking-wider mb-2 justify-between flex items-center">
                      <span>{t.contactFormMessage} <span className="text-red-500">*</span></span>
                      <span className="font-mono text-[9px] text-claire-accent-gold italic">Seyès Ruled Vellum 90g</span>
                    </label>
                    <div className="border border-claire-sage rounded-xl overflow-hidden shadow-sm relative">
                      {/* Purple ruled lines from style.css */}
                      <textarea
                        required
                        rows={10}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        disabled={isSending}
                        placeholder={lang === 'FR' ? "Chère manufacture, \n\nJe prends la plume..." : "Honorable manufacture, \n\nI compose these lines to..."}
                        style={{ color: formData.inkColor, caretColor: formData.inkColor }}
                        className="w-full bg-seyès py-6 px-12 text-base md:text-lg font-serif italic outline-none block resize-none leading-[24px] tracking-wide"
                        id="contact-message"
                      />
                    </div>
                  </div>

                  {/* Submission and Transport Animation trigger */}
                  <div className="flex justify-end pt-3">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="group bg-claire-blue hover:bg-[#1A368E] text-white px-8 py-3 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-3 shadow-sm hover:shadow-md disabled:opacity-50 disabled:pointer-events-none focus:outline-none cursor-pointer"
                      id="contact-submit-btn"
                    >
                      {isSending ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                          <span>{lang === 'FR' ? "Cachetage à la cire brute..." : "Applying wax seal..."}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                          <span>{t.contactFormSubmit}</span>
                        </>
                      )}
                    </button>
                  </div>

                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 px-4 space-y-6 animate-pulse"
                >
                  {/* Wax Seal Render */}
                  <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                    <div className="absolute inset-0 bg-red-700/80 rounded-full blur-[2px] animate-pulse"></div>
                    <div className="relative w-24 h-24 bg-gradient-to-br from-red-600 to-red-900 text-claire-cream border-2 border-red-500 rounded-full flex flex-col items-center justify-center shadow-xl p-2 font-display uppercase tracking-widest text-[9px] font-black leading-none text-center">
                      <Award className="w-8 h-8 text-claire-accent-gold mb-1" />
                      <span>CLAIREFONTAINE</span>
                      <span className="text-[7px] text-claire-gold font-semibold">SCEAU ROYAL</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-black text-claire-charcoal uppercase">
                      {lang === 'FR' ? "Pli scellé !" : "Letter Wax-Sealed!"}
                    </h3>
                    <p className="font-serif text-lg text-claire-muted max-w-md mx-auto italic leading-relaxed">
                      "{t.contactFormSuccess}"
                    </p>
                  </div>

                  <div className="pt-6 flex justify-center gap-4">
                    <button
                      onClick={resetForm}
                      className="bg-transparent hover:bg-black/5 text-claire-navy border border-claire-navy px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 focus:outline-none cursor-pointer"
                      id="write-new-letter-btn"
                    >
                      {lang === 'FR' ? "Rédiger un autre courrier" : "Write another letter"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Side Info Panel */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Ink display detail */}
            <div className="bg-white border border-claire-sage rounded-xl p-6 space-y-4">
              <h4 className="text-xs font-bold text-claire-accent-gold uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedInk.value }}></span>
                {lang === 'FR' ? 'Encre Active' : 'Active Ink'}
              </h4>
              <p className="font-serif text-lg font-bold text-claire-charcoal">
                {selectedInk.name}
              </p>
              <div className="h-0.5 bg-claire-sage"></div>
              <p className="text-xs font-serif text-claire-muted leading-relaxed italic">
                {lang === 'FR' 
                  ? "Cette encre traditionnelle de la collection d'écriture Clairefontaine, spécialement formulée pour sublimer notre papier vélin velouté, glisse avec une douceur divine tout en garantissant un séchage impeccable sans bavure."
                  : "This traditional ink from the Clairefontaine writing collection, specifically formulated to elevate our velvet brushed vellum paper, flows with divine softness while guaranteeing a perfect smudge-free finish."}
              </p>
            </div>

            {/* Practical information card */}
            <div className="bg-white border border-claire-sage rounded-xl p-6 space-y-4 shadow-sm">
              <h4 className="text-xs font-bold text-claire-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-claire-accent-gold" />
                <span>{lang === 'FR' ? "Dépôt des Plis" : "Postal Desk"}</span>
              </h4>
              <p className="text-xs font-serif text-claire-muted leading-relaxed">
                {lang === 'FR' 
                  ? "Toutes les missives numériques et physiques sont lues avec le plus grand intérêt. Nos secrétaires à la manufacture d'Étival répondent généralement sous 15 jours, par pli scellé à la plume."
                  : "All electronic and physical correspondence is parsed with attention. Our mill secretaries in Étival usually compose stamped pen-written answers inside 15 business days."}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
