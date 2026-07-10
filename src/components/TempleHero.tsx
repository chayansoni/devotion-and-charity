import React, { useState, useEffect } from "react";
import { Clock, Volume2, VolumeX } from "lucide-react";
import { startDrone, stopDrone } from "../utils/audio";
import { Language } from "../types";
import { TEMPLE_TRANSLATIONS, UI_LABELS } from "../translations";

interface TempleHeroProps {
  lang: Language;
}

export default function TempleHero({ lang }: TempleHeroProps) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const activeTemple = TEMPLE_TRANSLATIONS[lang] || TEMPLE_TRANSLATIONS["hindi"];
  const u = UI_LABELS[lang] || UI_LABELS["hindi"];

  // Update clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to IST (Indian Standard Time)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      
      // Select appropriate locale
      const locale = lang === "hindi" || lang === "marathi" ? "hi-IN" : "en-IN";
      setCurrentTime(new Intl.DateTimeFormat(locale, options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  const handleMusicToggle = () => {
    if (isMusicPlaying) {
      stopDrone();
      setIsMusicPlaying(false);
    } else {
      startDrone();
      setIsMusicPlaying(true);
    }
  };

  const sanctumLabel = lang === "hindi" ? "दिव्य गर्भगृह दर्शन" : lang === "marathi" ? "दिव्य गर्भगृह दर्शन" : "Divine Sanctum Darshan";
  const shikharaLabel = lang === "hindi" ? "भव्य मंदिर शिखर" : lang === "marathi" ? "भव्य मंदिर शिखर" : "Majestic Temple Spire";

  return (
    <header className="relative overflow-hidden bg-stone-950 text-white min-h-[90vh] flex flex-col justify-center px-4 md:px-8 border-b-4 border-orange-500 pt-24 pb-12">
      {/* Decorative Atmospheric Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay scale-105 transition-all duration-[2s]"
        style={{
          backgroundImage: `url('${activeTemple.bannerImage}')`
        }}
      />
      
      {/* Radial overlay gradient for a glowing auric effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/90 to-amber-950/40" />

      {/* Saffron & Saffron-accented light spots */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-orange-600/20 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12 px-4 md:px-0">
        
        {/* Left Column: Devotional Content & Controls */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Sacred Symbol and Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/80 border border-orange-500/30 text-orange-300 text-xs font-semibold uppercase tracking-widest mb-6 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            {activeTemple.slogan}
          </div>

          {/* Devotional Name */}
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-semibold tracking-wide text-orange-100 mb-4 px-2 lg:px-0 select-none leading-tight">
            {activeTemple.hindiName}
          </h2>

          {/* Name */}
          <h1 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white/90 mb-6 drop-shadow-md">
            {activeTemple.name}
          </h1>

          {/* Quick Intro */}
          <p className="font-sans text-stone-300 text-sm md:text-base max-w-2xl leading-relaxed mb-10 px-2 lg:px-0">
            {activeTemple.description}
          </p>

          {/* Controls Grid */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center lg:justify-start px-2 lg:px-0">
            
            {/* Audio Player Controller */}
            <button
              id="drone-audio-btn"
              onClick={handleMusicToggle}
              className={`flex items-center gap-3 px-6 py-3.5 rounded-xl border font-medium text-sm transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center ${
                isMusicPlaying
                  ? "bg-orange-600 text-white border-orange-500 glow-saffron scale-[1.03]"
                  : "bg-stone-900/90 text-stone-300 border-stone-800 hover:border-orange-500/50 hover:bg-stone-800"
              }`}
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="w-5 h-5 text-orange-200 animate-bounce flex-shrink-0" />
                  <span className="flex flex-col items-start leading-tight text-left">
                    <span className="font-semibold text-xs tracking-wider uppercase text-orange-100">{u.tanpuraActive}</span>
                    <span className="text-[10px] text-orange-200">{u.tanpuraDesc}</span>
                  </span>
                  <span className="flex gap-0.5 items-end h-3 ml-2 flex-shrink-0">
                    <span className="w-0.5 bg-orange-200 animate-[bounce_0.8s_infinite]" style={{ animationDelay: '0.1s' }} />
                    <span className="w-0.5 bg-orange-200 animate-[bounce_0.8s_infinite]" style={{ animationDelay: '0.3s' }} />
                    <span className="w-0.5 bg-orange-200 animate-[bounce_0.8s_infinite]" style={{ animationDelay: '0.5s' }} />
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <span className="flex flex-col items-start leading-tight text-left">
                    <span className="font-semibold text-xs tracking-wider uppercase text-stone-300">{u.playDrone}</span>
                    <span className="text-[10px] text-stone-500">{u.droneDesc}</span>
                  </span>
                </>
              )}
            </button>

            {/* Real-time IST Clock Badge */}
            <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-300 text-sm w-full sm:w-auto justify-center">
              <Clock className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <div className="text-left leading-tight">
                <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">
                  {lang === "hindi" ? "दर्शन का समय (IST)" : lang === "marathi" ? "दर्शनाची वेळ (IST)" : "Darshan Clock (IST)"}
                </div>
                <div className="font-mono text-base text-amber-100 font-semibold">{currentTime || "..."}</div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Staggered Jharokha (Temple Arch) Photo Frame Display */}
        <div className="lg:col-span-5 flex justify-center items-center gap-4 sm:gap-6 w-full py-8 lg:py-4">
          
          {/* Left Arch: Deities Sanctum */}
          <div className="group relative w-1/2 max-w-[210px] aspect-[3/4] rounded-t-full overflow-hidden border-2 border-amber-500/35 bg-stone-900 shadow-[0_0_30px_rgba(245,158,11,0.15)] hover:border-orange-500 transition-all duration-500 hover:shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent z-10 opacity-80" />
            <img 
              src={activeTemple.deitiesImage} 
              alt={sanctumLabel}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
            />
            {/* Elegant Caption */}
            <div className="absolute bottom-4 left-0 right-0 z-20 text-center px-2">
              <span className="font-serif text-xs md:text-sm font-semibold text-orange-200 drop-shadow-md tracking-wider">
                {sanctumLabel}
              </span>
            </div>
          </div>

          {/* Right Arch: Temple Spire (Staggered offset downwards) */}
          <div className="group relative w-1/2 max-w-[210px] aspect-[3/4] rounded-t-full overflow-hidden border-2 border-amber-500/35 bg-stone-900 shadow-[0_0_30px_rgba(245,158,11,0.15)] hover:border-orange-500 transition-all duration-500 hover:shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:scale-105 translate-y-6 lg:translate-y-10">
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent z-10 opacity-80" />
            <img 
              src={activeTemple.shikharaImage} 
              alt={shikharaLabel}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
            />
            {/* Elegant Caption */}
            <div className="absolute bottom-4 left-0 right-0 z-20 text-center px-2">
              <span className="font-serif text-xs md:text-sm font-semibold text-orange-200 drop-shadow-md tracking-wider">
                {shikharaLabel}
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Decorative Bottom Arch Shape (Traditional Indian Mandir Arc) */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-orange-50/10 clip-arch pointer-events-none" />
    </header>
  );
}
