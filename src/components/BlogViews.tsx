/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar, User, Clock, Share2, BookOpen, Quote } from 'lucide-react';
import { BlogArticle, BLOG_ARTICLES, TRANSLATIONS, PageId } from '../types';

interface BlogViewsProps {
  lang: 'FR' | 'EN';
  onArticleSelect?: (article: BlogArticle) => void;
  selectedArticle: BlogArticle | null;
  setSelectedArticle: (article: BlogArticle | null) => void;
  setCurrentPage: (page: PageId) => void;
}

export default function BlogViews({
  lang,
  selectedArticle,
  setSelectedArticle,
  setCurrentPage
}: BlogViewsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  const filteredArticles = BLOG_ARTICLES.filter(art => {
    const q = searchQuery.toLowerCase();
    const titleStr = art.title[l] || '';
    const categoryStr = art.category[l] || '';
    const summaryStr = art.summary[l] || '';
    const authorStr = art.author || '';
    return (
      titleStr.toLowerCase().includes(q) ||
      categoryStr.toLowerCase().includes(q) ||
      summaryStr.toLowerCase().includes(q) ||
      authorStr.toLowerCase().includes(q)
    );
  });

  const handleArticleClick = (art: BlogArticle) => {
    setSelectedArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
  };

  // RENDER BLOG ARTICLE DETAIL
  if (selectedArticle) {
    return (
      <section className="py-16 bg-claire-cream/35 paper-grain">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Back Trigger */}
          <button
            onClick={handleBackToList}
            className="group flex items-center gap-2 text-xs font-bold text-claire-gold hover:text-claire-blue uppercase tracking-wider mb-8 focus:outline-none"
            id="back-to-blog-list-btn"
          >
            <ChevronLeft className="w-4.5 h-4.5 transition-transform group-hover:-translate-x-1" />
            <span>{lang === 'FR' ? "Retour aux articles" : "Back to research"}</span>
          </button>

           {/* Core Article Area */}
          <article className="bg-white rounded-2xl border border-claire-gold/15 overflow-hidden shadow-xl vellum-card">
            
            {/* Header Cover Image */}
            <div className="relative h-64 md:h-96 w-full">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title[l]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-claire-gold text-claire-navy text-xs font-bold uppercase tracking-widest rounded-sm border border-white/20">
                  {selectedArticle.category[l]}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 md:p-12 space-y-8">
              
              {/* Meta information row */}
              <div className="flex flex-wrap gap-y-2 gap-x-6 text-xs text-claire-navy/50 font-mono border-b border-claire-gold/10 pb-6 items-center">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-claire-gold" />
                  <span>{selectedArticle.date[l]}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-claire-gold" />
                  <span>{selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-claire-gold" />
                  <span>{selectedArticle.readingTime[l]}</span>
                </div>
              </div>

              {/* Title & Core Poetic Intro */}
              <div className="space-y-4">
                <h1 className="font-display text-2xl md:text-4xl font-black text-claire-blue leading-tight">
                  {selectedArticle.title[l]}
                </h1>
                <p className="font-serif text-lg md:text-xl text-claire-navy/80 italic leading-relaxed pl-4 border-l-2 border-claire-gold py-1">
                  "{selectedArticle.summary[l]}"
                </p>
              </div>

              {/* Body Prose Columns */}
              <div className="font-serif text-base md:text-lg text-claire-navy/85 leading-relaxed space-y-6">
                {selectedArticle.content[l].map((paragraph, index) => {
                  if (index === 1) {
                    return (
                      <div key={index} className="space-y-6">
                        <p className="first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-claire-pink first-letter:font-extrabold first-letter:leading-none">
                          {paragraph}
                        </p>
                        {/* Elegant Quote break-out */}
                        <div className="bg-claire-cream/40 border-y border-claire-gold/15 p-6 rounded-xl text-center space-y-2 relative">
                          <Quote className="w-8 h-8 text-claire-gold/30 mx-auto" />
                          <p className="font-serif italic text-base text-claire-blue/80 max-w-xl mx-auto">
                            {lang === 'FR' 
                              ? "L'écriture sur le papier vélin est comme une conversation murmurée à travers les siècles, où l'esprit prend le temps de peser la grâce d'une virgule." 
                              : "Writing on premium vellum paper is like a conversation murmured through centuries, where the mind slows to measure the grace of a single comma."}
                          </p>
                        </div>
                      </div>
                    );
                  }
                  return <p key={index}>{paragraph}</p>;
                })}
              </div>

              {/* Share micro action */}
              <div className="pt-8 border-t border-claire-gold/10 flex justify-between items-center text-xs font-mono text-claire-gold">
                <span>✦ SOURCE: Manufacture Historique d'Étival</span>
                <button 
                  onClick={() => alert(lang === 'FR' ? "Lien de lecture copié !" : "Reading link copied to clipboard!")}
                  className="flex items-center gap-1 hover:text-claire-blue transition-colors focus:outline-none"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lang === 'FR' ? "Partager l'article" : "Share dispatch"}</span>
                </button>
              </div>

            </div>

          </article>

        </div>
      </section>
    );
  }

  // RENDER BLOG LIST GRID
  return (
    <section className="py-20 bg-claire-cream/30 paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="font-calligraphy text-4xl text-claire-gold block mb-2">
            {lang === 'FR' ? "Le Blog" : "The Blog"}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-black text-claire-navy tracking-tight uppercase">
            {t.latestArticles}
          </h2>
          <div className="w-24 h-[1px] bg-claire-gold mx-auto my-4"></div>
        </div>

        {/* Filter Input area */}
        <div className="max-w-md mx-auto mb-16 relative">
          <input
            type="text"
            placeholder={lang === 'FR' ? "Filtrer la littérature..." : "Filter dispatches..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-claire-gold/25 focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-2.5 px-4 rounded-full text-xs text-claire-navy focus:outline-none transition-all duration-200"
            id="blog-search-bar"
          />
        </div>

        {/* Bento/Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div 
              key={art.id} 
              className="bg-white border border-claire-gold/15 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 vellum-card group"
            >
              {/* Article Top Image */}
              <div className="relative h-48 overflow-hidden bg-zinc-100">
                <img
                  src={art.image}
                  alt={art.title[l]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-2.5 py-0.5 bg-claire-blue text-white text-[10px] font-bold tracking-widest uppercase rounded-sm border border-white/10">
                  {art.category[l]}
                </span>
              </div>

              {/* Article content block */}
              <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[10px] text-claire-navy/40 font-mono mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-claire-gold" />
                      {art.date[l]}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-claire-gold" />
                      {art.readingTime[l]}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-claire-navy group-hover:text-claire-blue line-clamp-2 leading-snug transition-colors">
                    {art.title[l]}
                  </h3>
                  <p className="font-serif text-sm text-claire-navy/60 mt-2 line-clamp-3 leading-relaxed">
                    {art.summary[l]}
                  </p>
                </div>

                <div className="pt-4 border-t border-claire-gold/10 mt-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-claire-navy/40 italic">Par {art.author.split(' ')[0]}</span>
                  <button
                    onClick={() => handleArticleClick(art)}
                    className="text-[11px] font-bold text-claire-gold group-hover:text-claire-blue uppercase tracking-widest transition-colors flex items-center gap-1 focus:outline-none"
                  >
                    <span>{t.seeArticle}</span>
                    <span className="text-sm font-light">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* No post alert */}
          {filteredArticles.length === 0 && (
            <div className="col-span-1 md:col-span-3 text-center py-16 bg-white rounded-2xl border border-claire-gold/10">
              <BookOpen className="w-12 h-12 text-claire-gold mx-auto opacity-30 mb-4" />
              <p className="font-serif italic text-lg text-claire-navy/60">
                {lang === 'FR' ? "Aucun manuscrit trouvé pour ce mot-clé." : "No documents found for that query."}
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
