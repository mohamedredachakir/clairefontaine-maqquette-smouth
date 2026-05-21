/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Feather, Heart, ExternalLink } from 'lucide-react';
import { PageId, BRANDS, TRANSLATIONS } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  lang: 'FR' | 'EN';
}

export default function Footer({ setCurrentPage, lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  return (
    <footer className="bg-[#1A1A1A] text-claire-cream font-sans border-t border-claire-sage">
      {/* Brands of the group banner */}
      <div className="bg-[#151515] py-12 px-4 md:px-8 border-b border-[#292929]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center font-display text-xl tracking-wider text-claire-accent-gold uppercase font-semibold mb-8">
            {t.ourBrands}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-stretch justify-items-center">
            {BRANDS.map((brand) => (
              <div 
                key={brand.name}
                className="bg-white/5 border border-white/10 hover:border-claire-accent-gold/40 p-4 rounded-lg flex flex-col justify-between text-center transition-all duration-300 w-full group hover:-translate-y-1"
              >
                <div>
                  <h4 className="font-sans font-black text-sm tracking-widest text-[#FDFCF8] group-hover:text-claire-accent-gold transition-colors">
                    {brand.logoText}
                  </h4>
                  <p className="text-[10px] text-[#BDC3C7]/80 mt-2 line-clamp-3 font-serif leading-relaxed">
                    {brand.description[l]}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-white/5 text-[9px] text-claire-accent-gold tracking-widest font-mono">
                  DEPUIS {brand.founded}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About/Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 bg-[#2C3E50] rounded-md flex items-center justify-center p-1 border border-white/10">
              <Feather className="w-4.5 h-4.5 text-white" />
            </div>
            <h4 className="font-display text-lg font-bold text-white tracking-tight">Clairefontaine</h4>
          </div>
          <p className="font-serif text-sm text-[#BDC3C7] leading-relaxed italic">
            "{t.aboutShort}"
          </p>
          <p className="text-xs text-[#5D6D7E] font-mono">
            {lang === 'FR' ? "Papeteries d'Étival-Clairefontaine S.A.S." : "Clairefontaine Mills Corp."}
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-claire-accent-gold uppercase tracking-widest">
            {lang === 'FR' ? "Savoir-faire" : "Craft heritage"}
          </h4>
          <ul className="space-y-2.5 text-sm text-[#BDC3C7]">
            <li>
              <button 
                onClick={() => setCurrentPage('about')}
                className="hover:text-white transition-colors hover:underline text-left focus:outline-none"
              >
                {lang === 'FR' ? "L'épopée Vosgienne (1858)" : "The Vosges Saga (1858)"}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setCurrentPage('about')}
                className="hover:text-white transition-colors hover:underline text-left focus:outline-none"
              >
                {lang === 'FR' ? "Le secret du Vélin 90g" : "The secret of 90g Vellum"}
              </button>
            </li>
            <li>
              <button 
                onClick={() => setCurrentPage('blog')}
                className="hover:text-white transition-colors hover:underline text-left focus:outline-none"
              >
                {lang === 'FR' ? "Ateliers calligraphiques" : "Calligraphy practices"}
              </button>
            </li>
            <li>
              <a 
                href="https://www.clairefontaine.fr/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors flex items-center gap-1 hover:underline"
              >
                <span>{lang === 'FR' ? "Site officiel" : "Official Website"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-claire-accent-gold uppercase tracking-widest">
            {lang === 'FR' ? "Collections" : "Collections"}
          </h4>
          <ul className="space-y-2.5 text-sm text-[#BDC3C7]">
            <li>
              <a href="#univers" className="hover:text-white transition-colors hover:underline">
                {lang === 'FR' ? "Cahier d'écolier Seyès" : "Traditional Seyes Notebook"}
              </a>
            </li>
            <li>
              <a href="#univers" className="hover:text-white transition-colors hover:underline">
                {lang === 'FR' ? "Papier à lettres Triomphe" : "Triomphe Social Pad"}
              </a>
            </li>
            <li>
              <a href="#univers" className="hover:text-white transition-colors hover:underline">
                {lang === 'FR' ? "Bloc aquarelle Fontaine" : "Fontaine Art Surface"}
              </a>
            </li>
            <li>
              <a href="#univers" className="hover:text-white transition-colors hover:underline">
                {lang === 'FR' ? "Carterie fine Pollen" : "Fine Pollen Card Stock"}
              </a>
            </li>
          </ul>
        </div>

        {/* Contact/HQ info */}
        <div className="space-y-4 text-sm text-[#BDC3C7]">
          <h4 className="text-xs font-bold text-claire-accent-gold uppercase tracking-widest">
            {lang === 'FR' ? "Manufacture Royale d'Étival" : "Royal Mill of Étival"}
          </h4>
          <div className="space-y-3 font-serif">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-claire-accent-gold shrink-0 mt-0.5" />
              <span>
                {lang === 'FR' 
                  ? "Route de Ban-de-Sapt, 88210 Étival-Clairefontaine, France" 
                  : "Route de Ban-de-Sapt, 88210 Etival-Clairefontaine, France"}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-claire-accent-gold shrink-0" />
              <span>+33 (0)3 29 42 42 42</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-claire-accent-gold shrink-0" />
              <span>contact@clairefontaine.fr</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="border-t border-[#292929] bg-[#111111] py-6 px-4 text-center text-xs text-[#5D6D7E] font-mono flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto gap-4">
        <div>
          © 2026 Clairefontaine — {lang === 'FR' ? "Tous droits de reproduction réservés." : "All rights reserved."}
        </div>
        <div className="flex items-center gap-1 justify-center">
          <span>{lang === 'FR' ? "Façonné avec amour pour l'art et l'écriture sainte" : "Crafted with devotion for high writing arts"}</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
          <span>{lang === 'FR' ? "dans les Vosges" : "in the Vosges"}</span>
        </div>
      </div>
    </footer>
  );
}
