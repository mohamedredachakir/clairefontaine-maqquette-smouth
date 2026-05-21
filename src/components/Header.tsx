/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, BookOpen, Globe, PenTool, Palette, Sparkles, Gift } from 'lucide-react';
import { PageId, UniversId, TRANSLATIONS } from '../types';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  lang: 'FR' | 'EN';
  setLang: (lang: 'FR' | 'EN') => void;
  selectedUnivers: UniversId | null;
  setSelectedUnivers: (univ: UniversId | null) => void;
  onSearch: (query: string) => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  lang,
  setLang,
  selectedUnivers,
  setSelectedUnivers,
  onSearch,
}: HeaderProps) {
  const [showUniversDropdown, setShowUniversDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowUniversDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUniversClick = (univ: UniversId) => {
    setSelectedUnivers(univ);
    setCurrentPage('univers');
    setShowUniversDropdown(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const universList = [
    { id: 'papeterie' as UniversId, label: lang === 'FR' ? 'Papeterie' : 'Stationery', desc: t.papeterieDesc, icon: PenTool, color: 'text-claire-blue' },
    { id: 'loisir-creatif' as UniversId, label: lang === 'FR' ? 'Loisir Créatif' : 'Arts & Crafts', desc: t.loisirDesc, icon: Sparkles, color: 'text-claire-gold' },
    { id: 'beaux-art' as UniversId, label: lang === 'FR' ? 'Beaux-Arts' : 'Fine Arts', desc: t.beauxArtDesc, icon: Palette, color: 'text-claire-purple' },
    { id: 'emballage' as UniversId, label: lang === 'FR' ? 'Emballage d\'Exception' : 'Royal Packaging', desc: t.emballageDesc, icon: Gift, color: 'text-emerald-700' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-claire-cream/95 backdrop-blur-md border-b border-claire-sage shadow-sm font-sans">
      {/* Top micro-bar */}
      <div className="w-full bg-claire-blue text-claire-cream text-xs py-1.5 px-4 md:px-8 flex justify-between items-center tracking-wider">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-claire-accent-gold animate-pulse"></span>
          <span>{lang === 'FR' ? "Savoir-faire papetier depuis 1858" : "French fine-paper mills since 1858"}</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'FR' ? 'EN' : 'FR')}
            className="flex items-center gap-1.5 hover:text-claire-accent-gold transition-colors duration-200 uppercase font-medium focus:outline-none"
            title="Changer de langue / Change language"
            id="lang-toggle-btn"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'FR' ? 'English (EN)' : 'Français (FR)'}</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center">
        {/* Logo area */}
        <button 
          onClick={() => { setCurrentPage('home'); setSelectedUnivers(null); }}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          id="logo-home-btn"
        >
          {/* Stylized Clairefontaine Logo with Natural Tones adaptation */}
          <div className="relative w-11 h-11 bg-claire-blue rounded-md flex items-center justify-center p-1.5 border border-[#E5E1D8] shadow-md group-hover:scale-105 transition-transform duration-300">
            {/* Ink drop & kid shape with clean geometries */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-claire-cream fill-current">
              <path d="M50,10 C50,10 75,45 75,65 C75,78.8 63.8,90 50,90 C36.2,90 25,78.8 25,65 C25,45 50,10 50,10 Z" className="text-claire-cream/20" />
              <circle cx="50" cy="55" r="16" className="text-claire-accent-gold" />
              <path d="M50,42 L55,52 L45,52 Z" />
              <path d="M40,70 Q50,62 60,70 L55,75 Q50,68 45,75 Z" />
            </svg>
            <div className="absolute -bottom-1 -right-1 bg-claire-accent-gold text-[7.5px] font-bold text-claire-charcoal px-1 rounded-sm border border-claire-cream">
              1858
            </div>
          </div>
          <div>
            <h1 className="font-display text-2xl font-black tracking-tight text-claire-navy group-hover:text-claire-blue transition-colors duration-200">
              Clairefontaine
            </h1>
            <p className="font-serif text-[10px] italic tracking-widest text-claire-muted font-semibold uppercase">
              {t.siteSub}
            </p>
          </div>
        </button>

        {/* Navigation & Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-6 w-full md:w-auto justify-center md:justify-end">
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => { setCurrentPage('home'); setSelectedUnivers(null); }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                currentPage === 'home' && !selectedUnivers
                  ? 'text-claire-blue bg-claire-gold/10 font-bold border-b-2 border-claire-blue'
                  : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
              }`}
              id="nav-home-btn"
            >
              {t.home}
            </button>

            {/* Univers Dropdown Trigger */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowUniversDropdown(!showUniversDropdown)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  currentPage === 'univers' || selectedUnivers
                    ? 'text-claire-blue bg-claire-gold/10 font-bold'
                    : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
                }`}
                id="nav-univers-dropdown-btn"
              >
                <span>{t.univers}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showUniversDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Univers Hover & Click Dropdown Panel */}
              {showUniversDropdown && (
                <div className="absolute left-[50%] -translate-x-1/2 md:translate-x-0 md:left-auto md:right-0 mt-2 w-80 md:w-96 bg-white rounded-xl shadow-xl border border-claire-sage overflow-hidden transition-all duration-300">
                  <div className="p-3 bg-claire-cream border-b border-claire-sage/60">
                    <p className="text-xs font-semibold text-claire-blue uppercase tracking-widest flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-claire-accent-gold" />
                      {lang === 'FR' ? "Savoir-faire et Émois" : "Craft universes"}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 divide-y divide-claire-sage/60 p-2">
                    {universList.map((univ) => {
                       const Icon = univ.icon;
                       return (
                         <button
                           key={univ.id}
                           onClick={() => handleUniversClick(univ.id)}
                           className={`w-full text-left p-3 hover:bg-claire-cream flex items-start gap-3 rounded-lg transition-colors group focus:outline-none ${
                             selectedUnivers === univ.id ? 'bg-claire-rose' : ''
                           }`}
                         >
                           <div className={`p-2 rounded-lg bg-claire-cream border border-claire-sage group-hover:bg-white transition-colors mt-0.5`}>
                             <Icon className={`w-4.5 h-4.5 ${univ.color}`} />
                           </div>
                           <div>
                             <p className="text-sm font-bold text-claire-navy group-hover:text-claire-blue transition-colors">
                               {univ.label}
                             </p>
                             <p className="text-xs text-claire-muted line-clamp-2 mt-0.5 leading-relaxed font-serif">
                               {univ.desc}
                             </p>
                           </div>
                         </button>
                       );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => { setCurrentPage('collection'); setSelectedUnivers(null); }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                currentPage === 'collection'
                  ? 'text-claire-blue bg-claire-gold/10 font-bold border-b-2 border-claire-blue'
                  : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
              }`}
              id="nav-collection-btn"
            >
              {lang === 'FR' ? 'Collections' : 'Collections'}
            </button>

            <button
              onClick={() => { setCurrentPage('about'); setSelectedUnivers(null); }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                currentPage === 'about'
                  ? 'text-claire-blue bg-claire-gold/10 font-bold border-b-2 border-claire-blue'
                  : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
              }`}
              id="nav-about-btn"
            >
              {t.about}
            </button>

            <button
              onClick={() => { setCurrentPage('blog'); setSelectedUnivers(null); }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                currentPage === 'blog' || currentPage === 'blog-detail'
                  ? 'text-claire-blue bg-claire-gold/10 font-bold border-b-2 border-claire-blue'
                  : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
              }`}
              id="nav-blog-btn"
            >
              {t.blog}
            </button>

            <button
              onClick={() => { setCurrentPage('contact'); setSelectedUnivers(null); }}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                currentPage === 'contact'
                  ? 'text-claire-blue bg-claire-gold/10 font-bold border-b-2 border-claire-blue'
                  : 'text-claire-navy/80 hover:text-claire-blue hover:bg-black/5'
              }`}
              id="nav-contact-btn"
            >
              {t.contact}
            </button>
          </nav>

          {/* Search form */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 w-44 md:w-56 text-xs text-claire-navy placeholder-claire-navy/40 bg-zinc-100 focus:bg-white focus:ring-1 focus:ring-claire-gold border border-transparent rounded-full focus:outline-none transition-all duration-300"
              id="header-search-input"
            />
            <Search className="absolute left-3 w-4 h-4 text-claire-navy/40" />
            <button type="submit" className="sr-only">Search</button>
          </form>
        </div>
      </div>
    </header>
  );
}
