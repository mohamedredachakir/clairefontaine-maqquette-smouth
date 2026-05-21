/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Award, ChevronRight, PenTool, Sparkles, Palette, Gift, AlertCircle, RefreshCw } from 'lucide-react';

import { PageId, UniversId, Product, BlogArticle, PRODUCTS, BLOG_ARTICLES, TRANSLATIONS } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import TimelineSection from './components/TimelineSection';
import ContactForm from './components/ContactForm';
import BlogViews from './components/BlogViews';
import ProductViews from './components/ProductViews';
import CollectionView from './components/CollectionView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [lang, setLang] = useState<'FR' | 'EN'>('FR');
  const [selectedUnivers, setSelectedUnivers] = useState<UniversId | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchActiveQuery, setSearchActiveQuery] = useState<string>('');

  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  // Auto-scroll to top upon page navigation shifts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentPage, selectedUnivers]);

  const handleSearch = (query: string) => {
    setSearchActiveQuery(query);
    setCurrentPage('home'); // Bring search results directly to home center
  };

  const clearSearch = () => {
    setSearchActiveQuery('');
  };

  // Perform a unified query lookup across both catalog and gazzete posts
  const searchMatchedProducts = PRODUCTS.filter((p) => {
    const q = searchActiveQuery.toLowerCase();
    const nameStr = p.name[l] || '';
    const titleStr = p.title[l] || '';
    const descStr = p.description[l] || '';
    const longDescStr = p.longDescription[l] || '';
    return (
      nameStr.toLowerCase().includes(q) ||
      titleStr.toLowerCase().includes(q) ||
      descStr.toLowerCase().includes(q) ||
      longDescStr.toLowerCase().includes(q)
    );
  });

  const searchMatchedArticles = BLOG_ARTICLES.filter((art) => {
    const q = searchActiveQuery.toLowerCase();
    const titleStr = art.title[l] || '';
    const summaryStr = art.summary[l] || '';
    const authorStr = art.author || '';
    return (
      titleStr.toLowerCase().includes(q) ||
      summaryStr.toLowerCase().includes(q) ||
      authorStr.toLowerCase().includes(q)
    );
  });

  // Universe selector helper
  const handleNavToUnivers = (univId: UniversId) => {
    setSelectedUnivers(univId);
    setSelectedProduct(null);
    setSearchActiveQuery('');
    setCurrentPage('univers');
  };

  return (
    <div className="min-h-screen bg-claire-cream text-claire-navy font-sans selection:bg-claire-gold/30 selection:text-claire-navy relative flex flex-col justify-between overflow-x-hidden">
      
      {/* Absolute watermark logo overlay */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-seyès opacity-[0.012] pointer-events-none rounded-full z-0"></div>

      {/* Main Global Navigation */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        lang={lang}
        setLang={setLang}
        selectedUnivers={selectedUnivers}
        setSelectedUnivers={setSelectedUnivers}
        onSearch={handleSearch}
      />

      {/* Primary Workspace Display */}
      <main className="flex-grow z-10 relative">
        <AnimatePresence mode="wait">
          
          {/* SEARCH OVERLAY RESULTS VIEW */}
          {searchActiveQuery ? (
            <motion.section
              key="search-pane"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 paper-grain"
            >
              <div className="flex justify-between items-center border-b border-claire-gold/30 pb-6">
                <div>
                  <h2 className="font-display text-2.5xl font-black text-claire-blue uppercase">
                    {t.searchTitle} "{searchActiveQuery}"
                  </h2>
                  <p className="text-xs text-claire-navy/40 font-mono mt-1">
                    ✦ {searchMatchedProducts.length} {lang === 'FR' ? "matières trouvées" : "papers located"} / {searchMatchedArticles.length} {lang === 'FR' ? "textes trouvés" : "chronicles found"}
                  </p>
                </div>
                <button
                  onClick={clearSearch}
                  className="p-2 rounded-full hover:bg-black/5 text-claire-navy transition-colors focus:outline-none flex items-center gap-1 text-xs uppercase font-mono tracking-wider text-claire-gold"
                  title="Fermer la recherche / Return"
                  id="search-close-btn"
                >
                  <X className="w-5 h-5" />
                  <span>{lang === 'FR' ? "Indice" : "Close"}</span>
                </button>
              </div>

              {/* Match Grids */}
              {searchMatchedProducts.length === 0 && searchMatchedArticles.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-claire-gold/15 max-w-lg mx-auto p-6 space-y-3 shadow-md">
                  <AlertCircle className="w-12 h-12 text-claire-gold mx-auto opacity-55 animate-bounce" />
                  <p className="font-serif italic text-lg text-claire-navy/70">
                    "{t.searchNoResult}"
                  </p>
                  <button
                    onClick={clearSearch}
                    className="mt-6 px-6 py-2 bg-claire-blue hover:bg-claire-navy text-white text-xs font-bold tracking-widest uppercase rounded-lg transition-all focus:outline-none"
                    id="search-reset-btn"
                  >
                    {lang === 'FR' ? "Réinitialiser" : "Try Again"}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  
                  {/* Products Matches Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <h3 className="font-display text-lg font-bold text-claire-navy uppercase border-l-2 border-claire-gold pl-3">
                      {lang === 'FR' ? "Trésors de notre Papeterie" : "Paper Treasures"}
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {searchMatchedProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedProduct(p);
                            setSelectedUnivers(p.univers);
                            setSearchActiveQuery('');
                            setCurrentPage('univers');
                          }}
                          className="bg-white border border-claire-gold/15 hover:border-claire-gold/40 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all duration-300 flex gap-4 items-center group vellum-card"
                        >
                          <img
                            src={p.image}
                            alt={p.name[l]}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-md object-cover border border-claire-gold/10"
                          />
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-claire-gold uppercase">{p.price}</span>
                            <h4 className="font-display text-sm font-bold text-claire-navy group-hover:text-claire-blue transition-colors leading-tight">
                              {p.name[l]}
                            </h4>
                            <p className="text-[10px] text-claire-navy/55 line-clamp-1 italic font-serif">
                              {p.description[l]}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Articles Matches Column */}
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="font-display text-lg font-bold text-claire-navy uppercase border-l-2 border-claire-gold pl-3">
                      {lang === 'FR' ? "Chroniques et Gazettes" : "Literary Chronicles"}
                    </h3>

                    <div className="space-y-4">
                      {searchMatchedArticles.map((art) => (
                        <div
                          key={art.id}
                          onClick={() => {
                            setSelectedArticle(art);
                            setSearchActiveQuery('');
                            setCurrentPage('blog');
                          }}
                          className="bg-white border border-claire-gold/15 hover:border-claire-gold/40 p-4 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 flex justify-between items-center group vellum-card"
                        >
                          <div className="space-y-1 pr-4">
                            <span className="text-[8px] font-mono font-bold text-claire-gold tracking-widest uppercase">{art.category[l]}</span>
                            <h4 className="font-display text-sm font-bold text-claire-navy group-hover:text-claire-blue transition-colors leading-snug">
                              {art.title[l]}
                            </h4>
                            <p className="text-[10px] text-claire-navy/40 font-mono italic">{art.date[l]}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-claire-gold shrink-0 transition-transform group-hover:translate-x-1" />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </motion.section>
          ) : (
            
            // NORMAL PAGE NAVIGATION FLOW
            <motion.div
              key={currentPage + (selectedUnivers || '')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {currentPage === 'home' && (
                <HomeSection
                  lang={lang}
                  setCurrentPage={setCurrentPage}
                  selectedUnivers={selectedUnivers}
                  setSelectedUnivers={setSelectedUnivers}
                  setSelectedArticle={setSelectedArticle}
                />
              )}

              {currentPage === 'about' && (
                <TimelineSection lang={lang} />
              )}

              {currentPage === 'collection' && (
                <CollectionView
                  lang={lang}
                  setCurrentPage={setCurrentPage}
                  setSelectedProduct={setSelectedProduct}
                  setSelectedUnivers={setSelectedUnivers}
                />
              )}

              {currentPage === 'contact' && (
                <ContactForm lang={lang} />
              )}

              {currentPage === 'blog' && (
                <BlogViews
                  lang={lang}
                  selectedArticle={selectedArticle}
                  setSelectedArticle={setSelectedArticle}
                  setCurrentPage={setCurrentPage}
                />
              )}

              {currentPage === 'univers' && selectedUnivers && (
                <ProductViews
                  lang={lang}
                  selectedUnivers={selectedUnivers}
                  setSelectedUnivers={handleNavToUnivers}
                  selectedProduct={selectedProduct}
                  setSelectedProduct={setSelectedProduct}
                  setCurrentPage={setCurrentPage}
                />
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Footer Banner */}
      <Footer setCurrentPage={setCurrentPage} lang={lang} />

    </div>
  );
}
