/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Feather, Compass, PenTool, Sparkles, Palette, Gift, BookOpen, Quote, ChevronRight, CheckCircle2 } from 'lucide-react';
import { PageId, UniversId, TRANSLATIONS, BLOG_ARTICLES, BRANDS, BlogArticle } from '../types';

interface HomeSectionProps {
  lang: 'FR' | 'EN';
  setCurrentPage: (page: PageId) => void;
  selectedUnivers: UniversId | null;
  setSelectedUnivers: (id: UniversId | null) => void;
  setSelectedArticle: (art: BlogArticle | null) => void;
}

export default function HomeSection({
  lang,
  setCurrentPage,
  selectedUnivers,
  setSelectedUnivers,
  setSelectedArticle,
}: HomeSectionProps) {
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  // Navigate directly to a specific universe category
  const handleUniversSelect = (id: UniversId) => {
    setSelectedUnivers(id);
    setCurrentPage('univers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArticleClick = (art: BlogArticle) => {
    setSelectedArticle(art);
    setCurrentPage('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const universes = [
    {
      id: 'papeterie' as UniversId,
      name: lang === 'FR' ? "Papeterie & Cahiers" : "Stationery & Notebooks",
      title: t.papeterieTitle,
      desc: t.papeterieDesc,
      icon: PenTool,
      color: 'bg-claire-blue text-claire-cream',
      borderColor: 'border-claire-blue/20',
      badge: lang === 'FR' ? 'Vélin Satiné' : 'Satin Brushed',
      gradient: 'from-claire-blue via-[#0c4ca1] to-claire-navy'
    },
    {
      id: 'loisir-creatif' as UniversId,
      name: lang === 'FR' ? "Loisirs Créatifs" : "Arts & Crafts",
      title: t.loisirTitle,
      desc: t.loisirDesc,
      icon: Sparkles,
      color: 'bg-claire-gold text-claire-navy border-claire-gold/30',
      borderColor: 'border-claire-gold/30',
      badge: lang === 'FR' ? 'Pollen & Décopatch' : 'Art Papers',
      gradient: 'from-amber-700 via-claire-gold to-amber-900'
    },
    {
      id: 'beaux-art' as UniversId,
      name: lang === 'FR' ? "Beaux-Arts d'Exception" : "Fine Art Materials",
      title: t.beauxArtTitle,
      desc: t.beauxArtDesc,
      icon: Palette,
      color: 'bg-purple-900 text-claire-cream',
      borderColor: 'border-purple-900/20',
      badge: lang === 'FR' ? 'Aquarelle & Pastels' : 'Watercolors & Pastel',
      gradient: 'from-purple-800 via-purple-905 to-purple-950'
    },
    {
      id: 'emballage' as UniversId,
      name: lang === 'FR' ? "Emballage & Cadeaux" : "Premium Gift wraps",
      title: t.emballageTitle,
      desc: t.emballageDesc,
      icon: Gift,
      color: 'bg-emerald-900 text-claire-cream',
      borderColor: 'border-emerald-900/20',
      badge: lang === 'FR' ? 'Krafts Brun d’Alsace' : 'Eco-Foil Crafting',
      gradient: 'from-emerald-800 via-emerald-850 to-emerald-950'
    }
  ];

  return (
    <div className="font-sans">
      
      {/* 1. HERO BANNER SECTION (Natural Tones traditional french design) */}
      <section className="relative py-28 md:py-36 bg-[#F9F7F2] overflow-hidden paper-grain border-b border-claire-sage">
        
        {/* Artistic Decor Sand Line skew */}
        <div className="absolute top-0 right-0 w-80 h-full bg-[#E5E1D8]/25 -skew-x-12 transform translate-x-28 hidden lg:block pointer-events-none z-0"></div>
        {/* Graded Seyes back lines as secondary watermark */}
        <div className="absolute inset-0 bg-seyès opacity-[0.035] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Poetic description and buttons column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <span className="uppercase tracking-[0.3em] text-[10px] font-bold text-claire-blue bg-blue-50 px-3.5 py-1 rounded-full inline-block">
              {lang === 'FR' ? "Depuis 1858" : "Since 1858"}
            </span>

            <h1 className="font-serif text-5xl md:text-7xl stroke-claire-navy text-claire-charcoal leading-[1.05] tracking-tight">
              {lang === 'FR' ? (
                <>
                  L'art de l'écriture <br/>
                  <span className="italic font-light text-claire-muted font-serif">à la française</span>
                </>
              ) : (
                <>
                  The art of fine writing <br/>
                  <span className="italic font-light text-claire-muted font-serif">in French style</span>
                </>
              )}
            </h1>

            <p className="font-sans text-base md:text-lg text-claire-muted max-w-lg font-light leading-relaxed">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => { setCurrentPage('collection'); }}
                className="bg-claire-blue hover:bg-[#1A368E] text-white px-8 py-3 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none cursor-pointer"
                id="hero-cta-explore"
              >
                {t.heroCta}
              </button>
              <button
                onClick={() => { setCurrentPage('about'); }}
                className="bg-transparent hover:bg-black/5 text-claire-navy border border-[#2C3E50] px-8 py-3 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 focus:outline-none cursor-pointer"
                id="hero-cta-history"
              >
                {t.about}
              </button>
            </div>
          </div>

          {/* Majestic Image Frame Showcase column */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-[#E5E1D8] rounded-2xl rotate-2 opacity-30 pointer-events-none scale-102"></div>
            
            {/* Main Visual box vellum mock */}
            <div className="relative bg-white border border-[#E5E1D8] p-4 rounded-xl shadow-lg vellum-card">
              <img
                src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=650&q=80"
                alt="Clairefontaine Traditional fountain write"
                referrerPolicy="no-referrer"
                className="w-full rounded-lg shadow-sm border border-claire-sage/60"
              />
              <div className="mt-4 pt-3 border-t border-claire-sage/60 flex justify-between items-center text-[10px] font-mono text-claire-muted tracking-widest uppercase">
                <span>✦ PAPIER VÉLIN DE SÉCURITÉ</span>
                <span>ORIGIN: VOSGES, FRANCE</span>
              </div>
            </div>

            {/* Vertical Decorative Sticks */}
            <div className="absolute -bottom-8 -right-4 flex flex-col gap-2 pointer-events-none hidden md:flex">
              <div className="w-[3px] h-12 bg-claire-blue"></div>
              <div className="w-[3px] h-4 bg-claire-gold/45"></div>
              <div className="w-[3px] h-4 bg-claire-gold/45"></div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. MINI ABOUT SECTION (The story of satin smooth paper) */}
      <section className="py-20 bg-claire-cream paper-grain border-b border-claire-sage">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative vellum-card border border-claire-sage p-6 rounded-xl bg-white shadow-lg flex flex-col items-center text-center space-y-4">
              {/* Blue and gold graphics and feathers */}
              <div className="w-14 h-14 bg-claire-blue text-claire-cream rounded-md flex items-center justify-center border border-claire-sage">
                <Feather className="w-6.5 h-6.5" />
              </div>
              <h4 className="font-serif text-xl font-bold text-claire-navy leading-normal uppercase">
                {lang === 'FR' ? "Vélin Velouté 90g" : "Velvet Brushed Vellum"}
              </h4>
              <p className="font-serif text-sm text-claire-muted italic leading-relaxed">
                {lang === 'FR' 
                  ? "Un satinage d'enfer calandré à l'ancienne sans acide ni chlore toxique pour préserver l'éclat intemporel de la plume."
                  : "An incredible satin-matte finish pressed with vintage rollers without acid or trace chlorine to guarantee pen safety."}
              </p>
              <div className="text-[10px] font-mono text-claire-accent-gold tracking-widest uppercase flex gap-4 border-t border-claire-sage pt-3 w-full justify-center">
                <span>✦ REF: CF-1858</span>
                <span>✦ SATINÉ COUTURE</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="font-calligraphy text-4xl text-claire-accent-gold block">
              {t.miniAboutTitle}
            </span>
            <h2 className="font-serif text-2.5xl md:text-3.5xl font-black text-claire-navy tracking-tight uppercase leading-none">
              {lang === 'FR' ? "La Formule Secrète d'Étival" : "The Secret Formula of Étival"}
            </h2>
            <div className="w-20 h-0.5 bg-claire-blue"></div>
            <p className="font-sans text-sm md:text-base text-claire-muted leading-relaxed">
              {t.miniAboutDesc1}
            </p>
            <p className="font-sans text-sm md:text-base text-claire-muted leading-relaxed">
              {t.miniAboutDesc2}
            </p>
            
            <div className="pt-4 flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-claire-blue font-mono">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>98% {lang === 'FR' ? "EAUX PROCESS RECYCLÉES" : "WATER EFFLUENT RECIRCULATED"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-claire-blue font-mono">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>100% {lang === 'FR' ? "MASSES VOSGIENNES REBOISÉES" : "WOOD FIBER FROM SUSTAINED FORESTS"}</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. UNIVERS SECTION (Cards to see all universes directly for search) */}
      <section className="py-24 bg-white border-b border-claire-sage font-sans" id="univers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section banner title */}
          <div className="text-center space-y-3">
            <span className="font-calligraphy text-4xl text-claire-accent-gold block mb-1">
              {lang === 'FR' ? "Collections Royales" : "Fine Collections"}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-black text-claire-navy tracking-tight uppercase">
              {t.allUniversesSectionTitle}
            </h2>
            <div className="w-24 h-[1px] bg-claire-blue mx-auto"></div>
          </div>

          {/* Grid Layout Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {universes.map((univ) => {
              const Icon = univ.icon;
              return (
                <div 
                  key={univ.id}
                  onClick={() => handleUniversSelect(univ.id)}
                  className="bg-white border border-claire-sage rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 cursor-pointer vellum-card group"
                >
                  <div className="space-y-4">
                    {/* Icon circle box */}
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center border border-claire-sage ${univ.color} shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    
                    {/* Universe metadata details */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-claire-accent-gold tracking-widest uppercase">{univ.badge}</span>
                      <h3 className="font-serif text-lg font-bold text-claire-charcoal group-hover:text-claire-blue transition-colors leading-snug">
                        {univ.name}
                      </h3>
                    </div>

                    <p className="font-serif text-sm text-claire-muted leading-relaxed italic pr-1">
                      "{univ.desc}"
                    </p>
                  </div>

                  <div className="pt-6 border-t border-claire-sage mt-6 flex justify-between items-center text-xs font-mono font-bold text-claire-accent-gold group-hover:text-claire-blue transition-colors uppercase">
                    <span>{t.viewProducts}</span>
                    <span className="text-sm font-light uppercase">→</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. MINI BLOG SECTION (Beautiful latest entries) */}
      <section className="py-24 bg-claire-cream paper-grain border-b border-claire-sage">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Block titles */}
          <div className="flex flex-col sm:flex-row justify-between items-end border-b border-claire-sage pb-5">
            <div className="text-left space-y-1">
              <span className="font-calligraphy text-4xl text-claire-accent-gold block leading-none">
                {lang === 'FR' ? "Le Blog" : "The Blog"}
              </span>
              <h2 className="font-serif text-2.5xl md:text-3.5xl font-bold text-claire-charcoal tracking-tight uppercase">
                {t.latestArticles}
              </h2>
            </div>
            <button
              onClick={() => { setCurrentPage('blog'); setSelectedArticle(null); }}
              className="text-xs font-bold text-claire-accent-gold hover:text-claire-blue tracking-widest uppercase transition-colors shrink-0 mt-4 sm:mt-0 font-mono focus:outline-none cursor-pointer"
              id="view-all-gazzete-posts"
            >
              {lang === 'FR' ? "Tout le blog" : "Explore entire blog"} →
            </button>
          </div>

          {/* Staggered Row representation (Bento focus on top 2 articles) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {BLOG_ARTICLES.slice(0, 2).map((art) => (
              <div 
                key={art.id}
                onClick={() => handleArticleClick(art)}
                className="bg-white rounded-xl border border-claire-sage p-6 md:p-8 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer transition-all duration-300 font-sans grid grid-cols-1 md:grid-cols-12 gap-6 items-center vellum-card group"
              >
                <div className="md:col-span-5 relative h-40 rounded-lg overflow-hidden bg-[#F9F7F2] border border-claire-sage">
                  <img
                    src={art.image}
                    alt={art.title[l]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-claire-blue text-white text-[8px] font-bold uppercase tracking-widest rounded-sm">
                    {art.category[l]}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <span className="text-[10px] text-claire-accent-gold tracking-widest font-mono uppercase">{art.date[l]} / {art.readingTime[l]}</span>
                  <h3 className="font-serif text-md font-bold text-claire-charcoal leading-snug group-hover:text-claire-blue line-clamp-2 transition-colors uppercase">
                    {art.title[l]}
                  </h3>
                  <p className="font-serif text-xs text-claire-muted line-clamp-2 leading-relaxed italic">
                    "{art.summary[l]}"
                  </p>
                  <p className="text-[10px] font-mono text-claire-muted/70 uppercase pt-1">
                    {lang === 'FR' ? `Rédigé par ${art.author}` : `Drafted by ${art.author}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
