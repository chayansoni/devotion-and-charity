import React, { useState } from "react";
import { MapPin, Calendar, Clock, Compass, Copy, Check, Map, ExternalLink, Shield, Home } from "lucide-react";
import { Language } from "../types";
import { getActiveTemple, getUiLabels } from "../data";

interface VisitorGuideProps {
  lang: Language;
}

export default function VisitorGuide({ lang }: VisitorGuideProps) {
  const [copied, setCopied] = useState(false);

  const activeTemple = getActiveTemple(lang);
  const u = getUiLabels(lang);
  const addressText = activeTemple.address;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="visitor-guide" className="py-20 px-4 md:px-8 bg-stone-900 text-stone-100 border-t-4 border-orange-600">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-sm uppercase tracking-widest text-amber-500 font-bold mb-2">
            {lang === "hindi" ? "यात्रा की योजना बनाएं" : lang === "marathi" ? "प्रवासाची योजना बनवा" : "Plan Your Visit"}
          </h2>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            {u.visitorGuideTitle}
          </h3>
          <p className="text-stone-400 leading-relaxed text-sm md:text-base">
            {u.visitorGuideSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Fast Facts */}
          <div className="lg:col-span-5 bg-stone-950 p-6 md:p-8 rounded-3xl border border-stone-800 flex flex-col justify-between">
            <div>
              <h4 className="font-serif text-xl font-bold text-white mb-6 pb-2 border-b border-stone-800 flex items-center gap-2">
                <Compass className="w-5 h-5 text-orange-500" />
                {lang === "hindi" ? "मुख्य आकर्षण" : lang === "marathi" ? "मुख्य वैशिष्ट्ये" : "Essential Highlights"}
              </h4>

              <div className="space-y-6">
                {activeTemple.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-orange-950 text-orange-400 shrink-0">
                      {highlight.iconName === "clock" && <Clock className="w-5 h-5" />}
                      {highlight.iconName === "calendar" && <Calendar className="w-5 h-5" />}
                      {highlight.iconName === "map-pin" && <MapPin className="w-5 h-5" />}
                      {highlight.iconName === "home" && <Home className="w-5 h-5" />}
                      {highlight.iconName === "shield" && <Shield className="w-5 h-5" />}
                    </div>
                    <div>
                      <h5 className="font-serif font-bold text-stone-200 text-sm">{highlight.title}</h5>
                      <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Always include physical layout/address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-blue-950 text-blue-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-stone-200 text-sm">{u.sacredAddress}</h5>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      {activeTemple.address}<br />
                      Plus Code: <span className="font-mono text-stone-300 font-semibold">{activeTemple.plusCode}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address copier and action buttons */}
            <div className="mt-8 pt-6 border-t border-stone-800 space-y-3">
              <div className="p-3 bg-stone-900 rounded-xl flex items-center justify-between text-xs text-stone-300">
                <span className="truncate pr-2">{addressText}</span>
                <button
                  id="copy-address-btn"
                  onClick={handleCopyAddress}
                  className="p-2 bg-stone-850 hover:bg-orange-950 hover:text-orange-300 rounded-lg shrink-0 transition-colors duration-200 cursor-pointer"
                  title="Copy physical address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={activeTemple.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-stone-850 hover:bg-stone-800 rounded-xl text-xs font-semibold text-stone-300 border border-stone-800 transition-colors duration-200"
                >
                  <Map className="w-4 h-4 text-orange-500" />
                  {u.viewOnMaps}
                </a>
                <a
                  href={activeTemple.lakeViewOrNearbyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-stone-850 hover:bg-stone-800 rounded-xl text-xs font-semibold text-stone-300 border border-stone-800 transition-colors duration-200"
                >
                  <ExternalLink className="w-4 h-4 text-blue-400" />
                  {u.batukBhairavShrine || "Batuk Bhairav Shrine"}
                </a>
              </div>
            </div>

          </div>

          {/* Right Block: Live Busy Times Dashboard */}
          <div className="lg:col-span-7 bg-stone-950 p-6 md:p-8 rounded-3xl border border-stone-800 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h4 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    {u.popularHours}
                  </h4>
                  <p className="text-xs text-stone-400 mt-1">
                    {u.busyTimesDesc}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider self-start sm:self-center">
                  {lang === "hindi" ? "स्थिति: सक्रिय" : lang === "marathi" ? "स्थिती: सक्रिय" : "Status: Active"}
                </span>
              </div>

              {/* Bar charts recreating the Google Maps visualization */}
              <div className="space-y-4">
                {activeTemple.busyTimes.map((item) => (
                  <div key={item.hour} className="flex items-center gap-4 text-xs">
                    
                    {/* Hour plate */}
                    <span className="w-16 text-stone-400 font-mono text-right">{item.hour}</span>
                    
                    {/* Bar track */}
                    <div className="flex-1 bg-stone-900 h-6 rounded-full overflow-hidden border border-stone-850 relative group">
                      
                      {/* Active fill bar */}
                      <div
                        className="h-full bg-gradient-to-r from-orange-600 to-amber-500 rounded-full transition-all duration-1000"
                        style={{ width: `${item.busyLevel}%` }}
                      />
                      
                      {/* Interactive text showing density on hover */}
                      <div className="absolute inset-0 flex items-center pl-4 text-[10px] font-bold text-white opacity-85">
                        {item.text}
                      </div>

                      {/* Right tag of percent */}
                      <span className="absolute right-3 top-1 text-[9px] text-stone-500 font-semibold">
                        {item.busyLevel}%
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Travel advice and tips */}
            <div className="mt-8 p-4 rounded-2xl bg-orange-950/20 border border-orange-500/15 text-xs text-stone-300 leading-relaxed">
              <span className="font-bold text-orange-400 block mb-1">{u.importantTips}</span>
              <ul className="list-disc pl-4 space-y-1 text-stone-400">
                {activeTemple.tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
