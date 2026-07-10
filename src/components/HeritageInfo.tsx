import React from "react";
import { Landmark, Compass, Home, Sparkles } from "lucide-react";
import { Language } from "../types";
import { HERITAGE_TRANSLATIONS } from "../translations";

interface HeritageInfoProps {
  lang: Language;
}

export default function HeritageInfo({ lang }: HeritageInfoProps) {
  const t = HERITAGE_TRANSLATIONS[lang] || HERITAGE_TRANSLATIONS["hindi"];

  return (
    <section id="heritage-info" className="py-20 px-4 md:px-8 bg-stone-900 text-stone-100 relative overflow-hidden">
      
      {/* Decorative light elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-600/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-500/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-sm uppercase tracking-widest text-amber-500 font-bold mb-2">
            {t.sectionHeader}
          </h2>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            {t.mainTitle}
          </h3>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded" />
        </div>

        {/* Bento Grid layout representing different heritage dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Main big box: Historical Foundation */}
          <div className="md:col-span-8 bg-stone-950/80 p-8 rounded-3xl border border-stone-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-950 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-6">
                <Landmark className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-white mb-3">
                {t.box1Title}
              </h4>
              <p className="text-stone-300 leading-relaxed text-sm md:text-base mb-4">
                {t.box1Text1}
              </p>
              <p className="text-stone-400 leading-relaxed text-sm">
                {t.box1Text2}
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center gap-4 text-xs text-stone-400">
              <span className="px-3 py-1 rounded-full bg-orange-950 text-orange-300 font-semibold uppercase tracking-wider">
                {t.eraBadge}
              </span>
              <span>•</span>
              <span>{t.routeBadge}</span>
              <span>•</span>
              <span>{t.deityBadge}</span>
            </div>
          </div>

          {/* Side box 1: Geography */}
          <div className="md:col-span-4 bg-stone-950/80 p-8 rounded-3xl border border-stone-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-950 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl font-bold text-white mb-3">
                {t.box2Title}
              </h4>
              <p className="text-stone-300 leading-relaxed text-xs md:text-sm">
                {t.box2Text}
              </p>
            </div>
            
            <div className="mt-6 font-serif text-sm font-semibold text-amber-300 flex items-center gap-1">
              <span>{t.box2Footer}</span>
            </div>
          </div>

          {/* Side box 2: Lodging */}
          <div className="md:col-span-4 bg-stone-950/80 p-8 rounded-3xl border border-stone-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Home className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl font-bold text-white mb-3">
                {t.box3Title}
              </h4>
              <p className="text-stone-300 leading-relaxed text-xs md:text-sm">
                {t.box3Text}
              </p>
            </div>
            
            <div className="mt-6 font-serif text-sm font-semibold text-emerald-400 flex items-center gap-1">
              <span>{t.box3Footer}</span>
            </div>
          </div>

          {/* Bottom box: Celebrations */}
          <div className="md:col-span-8 bg-gradient-to-r from-orange-950/60 to-stone-950 p-8 rounded-3xl border border-orange-900/30">
            <h4 className="font-serif text-xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-2xl animate-pulse">🔥</span>
              {t.bottomTitle}
            </h4>
            <p className="text-stone-300 leading-relaxed text-xs md:text-sm mb-4">
              {t.bottomText}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800">
                <div className="text-amber-500 font-bold text-lg">{t.stat1Number}</div>
                <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">{t.stat1Label}</div>
              </div>
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800">
                <div className="text-amber-500 font-bold text-lg">{t.stat2Number}</div>
                <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">{t.stat2Label}</div>
              </div>
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800">
                <div className="text-amber-500 font-bold text-lg">{t.stat3Number}</div>
                <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">{t.stat3Label}</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
