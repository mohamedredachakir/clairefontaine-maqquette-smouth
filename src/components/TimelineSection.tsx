/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Award, Droplets, PenTool, Trees, Users, ChevronRight, HelpCircle } from 'lucide-react';
import { TIMELINE_EVENTS, TRANSLATIONS } from '../types';

interface TimelineSectionProps {
  lang: 'FR' | 'EN';
}

const timelineIcons = [
  Droplets, // 1858 water
  BookOpen, // 1890 envelopes
  PenTool,  // 1950 notebooks
  Users,    // 1990 Rhodia
  Award,    // 1997 Heritage G Lalo/Herbin
  Trees,    // 2010 Avenue Mandarine / Eco
  Award     // 2026 Century
];

export default function TimelineSection({ lang }: TimelineSectionProps) {
  const [activeSegment, setActiveSegment] = useState<number>(0);
  const t = TRANSLATIONS[lang];
  const l = lang.toLowerCase() as 'fr' | 'en';

  return (
    <section className="py-20 bg-claire-cream paper-grain relative border-b border-claire-sage">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        
        {/* Artistic Intro Header */}
        <div className="text-center mb-16">
          <span className="font-calligraphy text-4xl text-claire-accent-gold block mb-2">
            {lang === 'FR' ? "Notre Histoire" : "Our Odyssey"}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-claire-charcoal tracking-tight uppercase">
            {t.timelineTitle}
          </h2>
          <div className="w-24 h-[1.5px] bg-claire-blue mx-auto my-4"></div>
          <p className="font-serif text-claire-muted max-w-2xl mx-auto italic">
            {t.timelineSubtitle}
          </p>
        </div>

        {/* Highlighted Event Panel (Interactive Carousel of Time) */}
        <div className="bg-white rounded-xl p-6 md:p-10 border border-claire-sage shadow-md vellum-card mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-seyès opacity-[0.035] pointer-events-none rounded-bl-full animate-pulse"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Year Bubble */}
            <div className="md:col-span-3 flex md:flex-col items-center justify-center text-center">
              <motion.div 
                key={activeSegment}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-claire-sage flex flex-col justify-center items-center bg-claire-rose text-claire-blue cursor-pointer shadow-sm select-none"
              >
                <span className="font-calligraphy text-xl text-claire-accent-gold md:-mb-1">Circa</span>
                <span className="font-serif text-2xl md:text-3xl font-black tracking-tight">{TIMELINE_EVENTS[activeSegment].year}</span>
              </motion.div>
            </div>

            {/* Event Description Content */}
            <div className="md:col-span-9 space-y-4">
              <motion.div
                key={`content-${activeSegment}`}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 bg-claire-blue/10 text-claire-blue rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {lang === 'FR' ? 'Époque Historique' : 'Historical Era'}
                  </span>
                  <div className="h-0.5 w-12 bg-claire-sage"></div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-claire-charcoal leading-tight">
                  {TIMELINE_EVENTS[activeSegment].title[l]}
                </h3>
                <p className="font-serif text-base text-claire-muted leading-relaxed italic pr-4">
                  "{TIMELINE_EVENTS[activeSegment].description[l]}"
                </p>
              </motion.div>

              {/* Little detail block showing Vosgian history */}
              <div className="pt-4 border-t border-claire-sage flex flex-wrap gap-4 text-xs font-mono text-claire-accent-gold">
                <div>✦ LOCUS: {lang === 'FR' ? "Étival, Massif des Vosges" : "Etival, Vosges Forest"}</div>
                <div>✦ EXPERTUS: {lang === 'FR' ? "Savoir-faire papetier royal" : "Royal paper fabrication"}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Slider Axis */}
        <div className="relative">
          {/* Axis Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-claire-sage -translate-y-1/2 hidden md:block"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-7 gap-4 relative z-10">
            {TIMELINE_EVENTS.map((evt, idx) => {
              const Icon = timelineIcons[idx] || HelpCircle;
              const isSelected = activeSegment === idx;
              
              return (
                <button
                  key={evt.year}
                  onClick={() => setActiveSegment(idx)}
                  className={`flex md:flex-col items-center p-3 rounded-lg border transition-all duration-300 relative text-left md:text-center w-full focus:outline-none cursor-pointer ${
                    isSelected 
                      ? 'bg-claire-blue border-claire-blue text-claire-cream shadow-md -translate-y-0.5' 
                      : 'bg-white border-claire-sage text-claire-charcoal hover:border-claire-muted hover:-translate-y-0.5'
                  }`}
                >
                  {/* Outer line link on selection on desktop */}
                  {isSelected && (
                    <span className="absolute top-0 bottom-0 left-0 w-1 md:w-auto md:h-1 md:left-0 md:right-0 bg-claire-accent-gold rounded-full md:top-auto md:-bottom-1.5"></span>
                  )}
                  
                  {/* Icon */}
                  <div className={`p-2 rounded-md ${isSelected ? 'bg-claire-accent-gold text-claire-charcoal' : 'bg-claire-rose text-claire-blue'} mb-0 md:mb-3 mr-3 md:mr-0 shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  {/* Years */}
                  <div>
                    <p className={`font-serif text-base font-black tracking-tight ${isSelected ? 'text-claire-accent-gold' : 'text-claire-navy'}`}>
                      {evt.year}
                    </p>
                    <p className="text-[10px] opacity-75 truncate max-w-[120px] font-sans">
                      {evt.title[l]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Artistic Side note */}
        <div className="mt-16 text-center bg-claire-rose border border-claire-sage rounded-xl p-4 max-w-xl mx-auto">
          <p className="text-xs font-serif text-claire-muted leading-relaxed">
            {lang === 'FR' 
              ? "Saviez-vous que notre usine d'Étival-Clairefontaine fonctionne sans interruption sur le même lit de rivière vosgien depuis le règne de Napoléon III ?" 
              : "Did you know our Étival-Clairefontaine mill has been operating continuously on the same Vosgian riverbed since the reign of Emperor Napoleon III?"}
          </p>
        </div>

      </div>
    </section>
  );
}
