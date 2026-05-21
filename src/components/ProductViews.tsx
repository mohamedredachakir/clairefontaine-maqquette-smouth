/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, MapPin, ExternalLink, ShoppingBag, Eye, Award, CheckCircle2, X, Search, Globe, Building, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, PRODUCTS, TRANSLATIONS, UniversId, PageId } from '../types';

const PARTNER_STORES = [
  { name: "Le Furet du Nord", city: "Lille", address: "15 Grand Place, 59000 Lille" },
  { name: "Papeterie Gibert Joseph", city: "Paris", address: "26 Boulevard Saint-Michel, 75006 Paris" },
  { name: "Rougier & Plé Filles du Calvaire", city: "Paris", address: "13-15 Boulevard des Filles du Calvaire, 75011 Paris" },
  { name: "Le BHV Marais", city: "Paris", address: "52 Rue de Rivoli, 75004 Paris" },
  { name: "Rougier & Plé Lyon", city: "Lyon", address: "15 Rue de la Charité, 69002 Lyon" },
  { name: "Decitre Lyon Bellecour", city: "Lyon", address: "29 Place Bellecour, 69002 Lyon" },
  { name: "Papeterie de l'Opéra", city: "Marseille", address: "20 Rue Paradis, 13001 Marseille" },
  { name: "Papeterie Michel", city: "Strasbourg", address: "24 Rue du Dôme, 67000 Strasbourg" },
  { name: "Librairie Kléber", city: "Strasbourg", address: "1 Rue des Francs-Bourgeois, 67000 Strasbourg" },
  { name: "Librairie Mollat", city: "Bordeaux", address: "15 Rue de la Porte Dijeaux, 33000 Bordeaux" },
  { name: "L'Art Exquis", city: "Nice", address: "12 Avenue Jean Médecin, 06000 Nice" },
  { name: "Boesner Nantes", city: "Nantes", address: "Chaussée de la Madeleine, 44000 Nantes" },
  { name: "Papeterie L'Écritoire", city: "Nancy", address: "14 Rue des Dominicains, 54000 Nancy" }
];

interface ProductViewsProps {
  lang: 'FR' | 'EN';
  selectedUnivers: UniversId;
  setSelectedUnivers: (id: UniversId | null) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (prod: Product | null) => void;
  setCurrentPage: (page: PageId) => void;
}

export default function ProductViews({
  lang,
  selectedUnivers,
  setSelectedUnivers,
  selectedProduct,
  setSelectedProduct,
  setCurrentPage
}: ProductViewsProps) {
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'online' | 'store'>('online');
  const [searchCity, setSearchCity] = useState('');

  // Filter products by active universe
  const activeProducts = PRODUCTS.filter(p => p.univers === selectedUnivers);

  // Define styling theme properties for each universe dynamically
  const universThemes = {
    'papeterie': {
      title: t.papeterieTitle,
      desc: t.papeterieDesc,
      bg: 'bg-claire-blue text-claire-cream',
      sub: '— Papier Vélin Satiné 90g',
      hoverAccent: 'group-hover:text-claire-blue',
      brandBadge: 'bg-[#faf7f2] text-claire-blue border-claire-blue/20',
      tagColor: 'text-claire-blue bg-claire-blue/10 border-claire-blue/20',
      linear: 'from-claire-navy to-[#052857]'
    },
    'loisir-creatif': {
      title: t.loisirTitle,
      desc: t.loisirDesc,
      bg: 'bg-claire-gold text-claire-navy',
      sub: '— Cartes Pollen & Pliages d’Art',
      hoverAccent: 'group-hover:text-claire-gold',
      brandBadge: 'bg-claire-navy text-claire-cream border-claire-navy/20',
      tagColor: 'text-claire-gold bg-claire-gold/10 border-claire-gold/20',
      linear: 'from-amber-750 to-[#927339]'
    },
    'beaux-art': {
      title: t.beauxArtTitle,
      desc: t.beauxArtDesc,
      bg: 'bg-purple-900 text-claire-cream',
      sub: '— Fontaine 100% Coton & Pastelmat',
      hoverAccent: 'group-hover:text-purple-800',
      brandBadge: 'bg-purple-100 text-purple-900 border-purple-200',
      tagColor: 'text-purple-700 bg-purple-50 border-purple-150',
      linear: 'from-purple-950 to-[#441a5b]'
    },
    'emballage': {
      title: t.emballageTitle,
      desc: t.emballageDesc,
      bg: 'bg-emerald-900 text-claire-cream',
      sub: "— Kraft Cannelé & Excellence Or d'Arabesque",
      hoverAccent: 'group-hover:text-emerald-700',
      brandBadge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      tagColor: 'text-emerald-700 bg-emerald-50 border-emerald-150',
      linear: 'from-emerald-950 to-[#0c442d]'
    }
  };

  const theme = universThemes[selectedUnivers] || universThemes['papeterie'];

  const handleProductClick = (prod: Product) => {
    setSelectedProduct(prod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCollection = () => {
    setSelectedProduct(null);
  };

  // 1. PRODUCT DETAIL VIEW
  if (selectedProduct) {
    const productBoutiques = selectedProduct.buyLocations
      .filter(loc => loc.type === 'boutique')
      .map(loc => ({
        name: loc.name,
        city: loc.city || 'Vosges',
        address: lang === 'FR' ? `${loc.name} - Point de vente agréé Clairefontaine` : `${loc.name} - Authorized Clairefontaine retailer`,
        isProductSpecific: true
      }));

    const allBoutiques = [
      ...productBoutiques,
      ...PARTNER_STORES.map(store => ({ ...store, isProductSpecific: false }))
    ];

    const filteredBoutiques = allBoutiques.filter(boutique => {
      const q = searchCity.toLowerCase();
      return (
        boutique.name.toLowerCase().includes(q) ||
        boutique.city.toLowerCase().includes(q) ||
        boutique.address.toLowerCase().includes(q)
      );
    });

    return (
      <section className="py-16 bg-claire-cream/40 paper-grain font-sans">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          {/* Back breadcrumb trigger */}
          <button
            onClick={handleBackToCollection}
            className="group flex items-center gap-2 text-xs font-bold text-claire-gold hover:text-claire-blue uppercase tracking-wider mb-10 focus:outline-none"
            id="back-to-collection-btn"
          >
            <ChevronLeft className="w-4.5 h-4.5 transition-transform group-hover:-translate-x-1" />
            <span>{t.backToUnivers}</span>
          </button>

          {/* Majestic specification layout sheet */}
          <div className="bg-white border border-claire-gold/25 rounded-3xl overflow-hidden shadow-xl vellum-card grid grid-cols-1 lg:grid-cols-12 gap-0 md:gap-4">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-zinc-50 border-r border-claire-gold/15">
              <div className="bg-white border border-claire-gold/10 p-4 rounded-2xl shadow-inner overflow-hidden flex items-center justify-center">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name[l]}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[380px] object-cover rounded-xl"
                />
              </div>

              {/* Artisan Seals */}
              <div className="mt-8 space-y-3 pt-6 border-t border-claire-gold/10 text-xs font-serif text-claire-navy/70">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-claire-blue shrink-0" />
                  <span>{lang === 'FR' ? "Certifié Neutre en Carbone, PEFC Vosges" : "PEPE Certified Sustainable Vosgienne wood"}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4.5 h-4.5 text-claire-gold shrink-0" />
                  <span>{lang === 'FR' ? "Véritable papier Vélin satiné Clairefontaine" : "Genuine satin-matte Clairefontaine paper surface"}</span>
                </div>
              </div>
            </div>

            {/* Core specification details columns */}
            <div className="lg:col-span-7 p-6 md:p-12 space-y-8 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase border ${theme.tagColor}`}>
                    {selectedUnivers.toUpperCase()}
                  </span>
                  <span className="font-display text-2xl font-black text-claire-navy">
                    {selectedProduct.price}
                  </span>
                </div>

                <h1 className="font-display text-2xl md:text-3.5xl font-black text-claire-blue leading-tight uppercase">
                  {selectedProduct.name[l]}
                </h1>
                
                <p className="font-serif text-lg text-claire-blue italic">
                  "{selectedProduct.title[l]}"
                </p>

                <p className="font-serif text-sm text-claire-navy/75 leading-relaxed">
                  {selectedProduct.longDescription[l]}
                </p>
              </div>

              {/* Why you'll love it block */}
              <div className="bg-claire-cream/40 border border-claire-gold/15 p-5 rounded-2xl">
                <h3 className="text-xs font-black text-claire-navy uppercase tracking-widest mb-3">
                  {t.featuresTitle}
                </h3>
                <ul className="space-y-2 text-xs font-serif text-claire-navy/80">
                  {selectedProduct.features[l].map((f, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-claire-gold">✦</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* High-fidelity Specifications sheets */}
              <div className="border-t border-claire-gold/15 pt-6 space-y-3">
                <h4 className="text-xs font-bold text-claire-navy uppercase tracking-wider">{t.specifications}</h4>
                <div className="grid grid-cols-2 gap-4 text-xs font-mono text-claire-navy/70">
                  {selectedProduct.specs.weight && (
                    <div className="flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>Grammage:</span>
                      <span className="font-semibold text-claire-navy">{selectedProduct.specs.weight}</span>
                    </div>
                  )}
                  {selectedProduct.specs.pages && (
                    <div className="flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>Feuillets:</span>
                      <span className="font-semibold text-claire-navy">{selectedProduct.specs.pages}</span>
                    </div>
                  )}
                  {selectedProduct.specs.ruling && (
                    <div className="col-span-2 flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>{lang === 'FR' ? "Réglure :" : "Format / Ruling :"}</span>
                      <span className="font-semibold text-claire-navy">{selectedProduct.specs.ruling}</span>
                    </div>
                  )}
                  {selectedProduct.specs.material && (
                    <div className="col-span-2 flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>{lang === 'FR' ? "Matière première :" : "Paper core stock :"}</span>
                      <span className="font-semibold text-claire-navy">{selectedProduct.specs.material[l]}</span>
                    </div>
                  )}
                  {selectedProduct.specs.dimensions && (
                    <div className="flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>Taille :</span>
                      <span className="font-semibold text-claire-navy">{selectedProduct.specs.dimensions}</span>
                    </div>
                  )}
                  {selectedProduct.specs.origin && (
                    <div className="col-span-2 flex justify-between border-b border-dashed border-claire-gold/10 pb-1.5 pr-2">
                      <span>Provenance :</span>
                      <span className="font-semibold text-claire-gold">{selectedProduct.specs.origin[l]}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Where to buy / Où acheter primary action section */}
              <div className="border-t border-claire-gold/20 pt-8 space-y-6">
                <div className="bg-claire-cream/40 border border-claire-gold/15 p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-claire-blue uppercase tracking-widest flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-claire-gold" />
                      <span>{t.whereToBuy}</span>
                    </h4>
                    <p className="text-xs text-claire-navy/75 font-serif leading-relaxed max-w-sm">
                      {lang === 'FR' 
                        ? "Trouvez nos collections d'écriture et d'art dans notre réseau de papeteries agréées et boutiques en ligne." 
                        : "Discover our writing and art collection across our certified stationery stores and online network."}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsBuyModalOpen(true);
                      setActiveTab('online');
                    }}
                    className="shrink-0 bg-claire-blue hover:bg-[#1A368E] text-white px-8 py-3.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md focus:outline-none cursor-pointer"
                    id="open-where-to-buy-modal-btn"
                  >
                    <span>{lang === 'FR' ? "Où acheter ?" : "Where to buy ?"}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Where to Buy Modal */}
        <AnimatePresence>
          {isBuyModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              {/* Modal Backdrop overlay click to close */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
                onClick={() => setIsBuyModalOpen(false)}
              />

              {/* Modal box */}
              <motion.div
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative w-full max-w-2xl bg-white border border-claire-gold/25 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh] font-sans"
              >
                {/* Header */}
                <div className="bg-[#1A1A1A] p-6 relative border-b border-claire-gold/20">
                  <button
                    onClick={() => setIsBuyModalOpen(false)}
                    className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors focus:outline-none"
                    aria-label="Fermer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  
                  <span className="font-calligraphy text-2.5xl text-claire-accent-gold block leading-none mb-1">
                    Les Papeteries de France
                  </span>
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider text-claire-cream">
                    {lang === 'FR' ? "Où acheter ?" : "Where to buy ?"}
                  </h3>
                  
                  {/* Product thumbnail strip inside header */}
                  <div className="mt-4 flex items-center gap-3 bg-white/5 border border-white/10 p-2.5 rounded-lg">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name[l]}
                      className="w-12 h-12 object-cover rounded border border-white/20"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wide truncate text-claire-cream">
                        {selectedProduct.name[l]}
                      </p>
                      <p className="text-[10px] text-[#BDC3C7] font-serif italic truncate">
                        "{selectedProduct.title[l]}"
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-claire-accent-gold shrink-0">
                      {selectedProduct.price}
                    </span>
                  </div>
                </div>

                {/* Tab Switcher / Directory Info Header */}
                <div className="bg-[#FAF7F2] border-b border-zinc-150 py-3 px-6 text-center font-mono text-[9px] uppercase tracking-wider text-claire-accent-gold font-bold">
                  {lang === 'FR' ? "Canaux d'Achat Agréés Clairefontaine" : "Authorized Clairefontaine Purchasing Channels"}
                </div>

                {/* Filter and search bar */}
                <div className="p-6 pb-0 font-sans">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-400" />
                    <input
                      type="text"
                      placeholder={lang === 'FR' ? "Filtrer par nom ou type (ex: Amazon, Bruneau...)" : "Filter by name or type (e.g. Amazon, Bruneau...)"}
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-claire-blue focus:ring-1 focus:ring-claire-blue py-3 pl-10 pr-4 rounded-xl text-xs text-claire-charcoal outline-none transition-all"
                      id="retailer-search"
                    />
                    {searchCity && (
                      <button
                        onClick={() => setSearchCity('')}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 hover:text-claire-navy font-mono"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Modal scrollable Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {(() => {
                    const OFFICIAL_RETAILERS = [
                      {
                        letter: "A",
                        name: "Amazon.fr",
                        category: lang === 'FR' ? "E-commerce • Livraison Express" : "E-commerce • Express Delivery",
                        type: lang === 'FR' ? "En ligne" : "Online",
                        action: lang === 'FR' ? "Acheter" : "Buy",
                        url: "https://www.amazon.fr/s?k=clairefontaine",
                        letterBg: "bg-orange-50 text-orange-700 border border-orange-200"
                      },
                      {
                        letter: "B",
                        name: "Bruneau",
                        category: lang === 'FR' ? "Bureau • Pro & Particuliers" : "Office Supplies • Pro & Retail",
                        type: lang === 'FR' ? "En ligne" : "Online",
                        action: lang === 'FR' ? "Acheter" : "Buy",
                        url: "https://www.bruneau.fr",
                        letterBg: "bg-blue-50 text-blue-700 border border-blue-200"
                      },
                      {
                        letter: "SC",
                        name: "Styles Collections",
                        category: lang === 'FR' ? "Papeterie • En magasin" : "Stationery • In Store",
                        type: lang === 'FR' ? "Boutique" : "Boutique",
                        action: lang === 'FR' ? "Localiser" : "Locate",
                        url: "https://www.clairefontaine.fr",
                        letterBg: "bg-amber-50 text-amber-700 border border-amber-200"
                      },
                      {
                        letter: "UF",
                        name: "Unite France SAS",
                        category: lang === 'FR' ? "Distributeur Officiel" : "Official Distributor",
                        type: lang === 'FR' ? "Showroom" : "Showroom",
                        action: lang === 'FR' ? "Contact" : "Contact",
                        actionType: "contact",
                        url: "#contact",
                        letterBg: "bg-purple-50 text-purple-700 border border-purple-200"
                      },
                      {
                        letter: "V",
                        name: "VEDI",
                        category: lang === 'FR' ? "E-commerce Spécialisé" : "Specialty E-commerce",
                        type: lang === 'FR' ? "En ligne" : "Online",
                        action: lang === 'FR' ? "Acheter" : "Buy",
                        url: "https://www.vedi.be",
                        letterBg: "bg-rose-50 text-rose-700 border border-rose-200"
                      }
                    ];

                    const filtered = OFFICIAL_RETAILERS.filter(r => {
                      const q = searchCity.toLowerCase();
                      return (
                        r.name.toLowerCase().includes(q) ||
                        r.category.toLowerCase().includes(q) ||
                        r.type.toLowerCase().includes(q)
                      );
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-10 text-zinc-400 font-serif italic text-xs">
                          {lang === 'FR' ? "Aucun distributeur correspondant." : "No matching distributors."}
                        </div>
                      );
                    }

                    return filtered.map((seller, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center justify-between gap-4 p-4 border border-zinc-150 rounded-xl hover:border-claire-gold/30 hover:bg-zinc-50/50 transition-all shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          {/* Seller Logo initial block */}
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-display text-sm font-black uppercase shrink-0 ${seller.letterBg}`}>
                            {seller.letter}
                          </div>

                          <div className="space-y-0.5">
                            <h4 className="font-display font-bold text-sm text-claire-navy leading-snug">
                              {seller.name}
                            </h4>
                            <p className="text-[11px] text-zinc-500 font-serif leading-none italic">
                              {seller.category}
                            </p>
                            <span className="inline-block text-[9px] font-mono uppercase bg-zinc-100 px-2 py-0.5 rounded text-zinc-600 mt-1 border border-zinc-200 leading-none">
                              {seller.type}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Buttons */}
                        {seller.actionType === 'contact' ? (
                          <button
                            onClick={() => {
                              setIsBuyModalOpen(false);
                              setCurrentPage('contact');
                              setTimeout(() => {
                                const el = document.getElementById('contact-name');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }, 150);
                            }}
                            className="bg-transparent hover:bg-claire-blue hover:text-white text-claire-blue border border-claire-blue px-4 py-2 rounded text-[10px] font-bold tracking-widest uppercase transition-all duration-300 focus:outline-none cursor-pointer"
                          >
                            {seller.action}
                          </button>
                        ) : (
                          <a
                            href={seller.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-claire-blue hover:bg-[#1A368E] text-white px-4 py-2 rounded text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-1 shadow-sm focus:outline-none"
                          >
                            <span>{seller.action}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ));
                  })()}
                </div>

                {/* Modal Footer block */}
                <div className="bg-zinc-50 border-t border-zinc-150 py-3.5 px-6 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                  <span>© Clairefontaine — Depuis 1858</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {lang === 'FR' ? "Réseau national à jour" : "Retail network updated"}
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </section>
    );
  }

  // 2. UNIVERSE CATEGORY OVERVIEW
  return (
    <div className="font-sans">
      
      {/* Immersive Header Banner tailored dynamically */}
      <section className={`relative py-28 px-4 md:px-8 overflow-hidden text-center bg-gradient-to-br ${theme.linear} border-b border-claire-gold`}>
        {/* Decorative ruled sheet pattern blending in */}
        <div className="absolute inset-0 bg-seyès opacity-5 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full pointer-events-none blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-claire-gold uppercase tracking-[0.25em]">{theme.sub}</span>
          <h1 className="font-display text-4xl md:text-5.5xl font-black tracking-tight text-white uppercase drop-shadow-sm">
            {theme.title}
          </h1>
          <div className="w-24 h-0.5 bg-claire-gold mx-auto"></div>
          <p className="font-serif text-lg text-claire-cream/80 max-w-2xl mx-auto italic leading-relaxed">
            "{theme.desc}"
          </p>
        </div>
      </section>

      {/* Grid of Products in this universe */}
      <section className="py-20 bg-claire-cream/35 paper-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-center border-b border-claire-gold/15 pb-4">
            <h3 className="font-display text-xl font-bold text-claire-navy uppercase">
              {lang === 'FR' ? "Les Chefs-d'œuvre de la Curation" : "Wonders of the Curation"}
            </h3>
            <span className="text-xs font-mono text-claire-gold">
              {activeProducts.length} {lang === 'FR' ? "Modèles Dispos" : "Models crafted"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-claire-gold/15 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 group vellum-card"
              >
                {/* Photo hover view */}
                <div className="relative h-56 overflow-hidden bg-zinc-50 border-b border-claire-gold/10">
                  <img
                    src={p.image}
                    alt={p.name[l]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => handleProductClick(p)}
                      className="bg-white hover:bg-claire-blue hover:text-white text-claire-navy rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase shadow-md transition-all flex items-center gap-1.5 focus:outline-none"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{lang === 'FR' ? "Examiner" : "Detail Sheets"}</span>
                    </button>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-[10px] text-claire-gold font-bold uppercase">{p.specs.weight || "ARTISANAL"}</span>
                      <span className="font-display text-sm font-black text-claire-navy">{p.price}</span>
                    </div>
                    <h4 
                      onClick={() => handleProductClick(p)}
                      className={`font-display text-lg font-black text-claire-navy leading-snug cursor-pointer transition-colors ${theme.hoverAccent}`}
                    >
                      {p.name[l]}
                    </h4>
                    <p className="font-serif text-xs text-claire-navy/60 line-clamp-2 italic">
                      "{p.description[l]}"
                    </p>
                  </div>

                  {/* Actions row */}
                  <div className="pt-4 border-t border-claire-gold/10 mt-2 flex justify-between items-center">
                    <span className="font-mono text-[9px] text-claire-navy/40 uppercase tracking-wider">{p.specs.origin ? p.specs.origin[l] : 'FRANCE'}</span>
                    <button
                      onClick={() => handleProductClick(p)}
                      className="text-[11px] font-bold text-claire-gold group-hover:text-claire-blue uppercase tracking-widest transition-colors flex items-center gap-1 focus:outline-none"
                    >
                      <span>{lang === 'FR' ? "Fiche produit" : "Configure"}</span>
                      <span className="font-light text-sm">→</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
