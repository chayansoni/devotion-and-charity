import React, { useState, useEffect } from "react";
import { Bell, Flame, Sparkles, AlertCircle, RefreshCw, Star } from "lucide-react";
import { getNavdurgaForms, getOfferings, getBlessingMantras, getUiLabels } from "../data";
import { playBellSound, playChimeSound } from "../utils/audio";
import { Language } from "../types";

interface FloatingItem {
  id: number;
  icon: string;
  x: number; // percentage width
}

interface VirtualDarshanProps {
  lang: Language;
}

export default function VirtualDarshan({ lang }: VirtualDarshanProps) {
  const [selectedFormIdx, setSelectedFormIdx] = useState(0);
  const [diyasLit, setDiyasLit] = useState(0);
  const [isDiyaGlowing, setIsDiyaGlowing] = useState(false);
  const [isBellRinging, setIsBellRinging] = useState(false);
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);
  const [activeBlessing, setActiveBlessing] = useState<{ sanskrit: string; translation: string } | null>(null);
  const [offeringNotification, setOfferingNotification] = useState<string | null>(null);

  const navdurgaForms = getNavdurgaForms(lang);
  const offerings = getOfferings(lang);
  const blessingMantras = getBlessingMantras(lang);
  const u = getUiLabels(lang);

  // Load diwa lighting count from local storage specific to the sendhwa temple
  useEffect(() => {
    const storageKey = `bijasan_diyas_lit_count_sendhwa`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setDiyasLit(parseInt(saved, 10));
    } else {
      const initial = 1840; // High devotional count for Sendhwa
      setDiyasLit(initial);
      localStorage.setItem(storageKey, initial.toString());
    }
  }, []);

  const handleRingBell = () => {
    setIsBellRinging(true);
    playBellSound();
    setTimeout(() => {
      setIsBellRinging(false);
    }, 1200);
  };

  const handleLightDiya = () => {
    setIsDiyaGlowing(true);
    playChimeSound();
    const newCount = diyasLit + 1;
    setDiyasLit(newCount);
    localStorage.setItem(`bijasan_diyas_lit_count_sendhwa`, newCount.toString());
    
    // Pick a random blessing mantra
    const randomIdx = Math.floor(Math.random() * blessingMantras.length);
    setActiveBlessing(blessingMantras[randomIdx]);
    
    setOfferingNotification(u.diyaSuccessNotification);
    setTimeout(() => {
      setOfferingNotification(null);
    }, 6000);
  };

  const handleOfferItem = (offering: typeof offerings[0]) => {
    playChimeSound();
    
    // Add floating visual items
    const newItem: FloatingItem = {
      id: Date.now() + Math.random(),
      icon: offering.icon,
      x: 30 + Math.random() * 40, // spread in center 40% of container
    };
    setFloatingItems((prev) => [...prev, newItem]);
    
    // Remove after animation completes (1.5 seconds)
    setTimeout(() => {
      setFloatingItems((prev) => prev.filter((item) => item.id !== newItem.id));
    }, 1500);

    // Update blessing card
    const randomIdx = Math.floor(Math.random() * blessingMantras.length);
    setActiveBlessing(blessingMantras[randomIdx]);

    const notificationText = `${u.offeredSuccessNotification} (${offering.name}) -> ${u.formLabel}: ${navdurgaForms[selectedFormIdx].name}`;
    setOfferingNotification(notificationText);
    setTimeout(() => {
      setOfferingNotification(null);
    }, 6000);
  };

  const currentForm = navdurgaForms[selectedFormIdx] || navdurgaForms[0];

  return (
    <section id="virtual-darshan" className="py-20 px-4 md:px-8 bg-orange-50/20 max-w-7xl mx-auto w-full">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-serif text-sm uppercase tracking-widest text-orange-600 font-bold mb-2">
          {lang === "hindi" ? "इंटरैक्टिव गर्भगृह" : lang === "marathi" ? "इंटरएक्टिव्ह गर्भगृह" : "Interactive Sanctum"}
        </h2>
        <h3 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mb-4">
          {u.navDarshan}
        </h3>
        <p className="text-stone-600 leading-relaxed text-sm md:text-base">
          {lang === "hindi" 
            ? "सेंधवा के पावन बड़ी बिजासन धाम के दर्शन घर बैठे प्राप्त करें। सिंह द्वार की पवित्र घंटियां बजाएं, माता के चरणों में दीपक जलाएं और पुष्प-प्रसाद अर्पित कर आशीर्वाद प्राप्त करें।"
            : lang === "marathi"
            ? "सेंधवाच्या पावन मोठ्या बिजासन धामाचे दर्शन घरबसल्या घ्या. सिंह दारातील पवित्र घंटा वाजवा, मातेच्या चरणी दिवा लावा आणि पुष्प-प्रसाद अर्पण करून आशीर्वाद मिळवा."
            : "Experience the deep spiritual vibrations of Badi Bijasan Dham Sendhwa. Ring the holy bell, light a sacred Diya, and offer flowers or sweets to receive divine protection."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Navdurga Selector */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-md border border-orange-100 flex flex-col h-full min-h-[580px]">
          <h4 className="font-serif text-lg font-bold text-stone-800 mb-2 pb-2 border-b border-orange-50 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            {u.selectNavdurgaForm}
          </h4>
          <p className="text-xs text-stone-500 mb-4 leading-relaxed">
            {u.navdurgaSubtitle}
          </p>

          {/* Form List buttons */}
          <div className="space-y-2 overflow-y-auto max-h-[300px] pr-1 flex-1 mb-6 scrollbar-thin">
            {navdurgaForms.map((form, idx) => (
              <button
                key={form.name + idx}
                id={`navdurga-btn-${idx}`}
                onClick={() => setSelectedFormIdx(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  selectedFormIdx === idx
                    ? "bg-orange-500 text-white shadow-md font-medium"
                    : "bg-orange-50/30 text-stone-700 hover:bg-orange-50 hover:text-orange-950"
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="text-xs opacity-80 uppercase tracking-widest font-semibold">
                    {lang === "hindi" ? `स्वरूप ${idx + 1}` : lang === "marathi" ? `स्वरूप ${idx + 1}` : `Form ${idx + 1}`}
                  </span>
                  <span className="font-serif text-sm font-bold">{form.name}</span>
                </div>
                <span className={`font-serif text-xs px-2 py-1 rounded-md ${
                  selectedFormIdx === idx ? "bg-orange-600 text-orange-100" : "bg-stone-100 text-stone-600"
                }`}>
                  {form.hindiName}
                </span>
              </button>
            ))}
          </div>

          {/* Detailed Info for Current Selected Form */}
          {currentForm && (
            <div className="mt-auto bg-stone-50 rounded-2xl p-4 border border-stone-100">
              <h5 className="font-serif text-xs font-bold text-orange-600 uppercase tracking-widest mb-1">{u.divineMantra}</h5>
              <p className="font-serif text-sm font-bold text-stone-800 mb-3 tracking-wide">{currentForm.mantra}</p>
              <h5 className="font-serif text-xs font-bold text-orange-600 uppercase tracking-widest mb-1">{u.significance}</h5>
              <p className="text-xs text-stone-600 leading-relaxed">{currentForm.significance}</p>
            </div>
          )}
        </div>

        {/* Middle Column: The Sacred Sanctum Display */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="relative w-full aspect-[3/4] bg-stone-900 rounded-3xl overflow-hidden border-4 border-amber-500 shadow-2xl flex flex-col justify-between p-6 glow-saffron select-none">
            
            {/* Ambient Background Aura */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-orange-950/20 to-transparent transition-opacity duration-700" />
            
            {/* Dynamic colored glow according to selected Navdurga form */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-orange-600/30 rounded-full filter blur-[50px] animate-pulse pointer-events-none" />

            {/* Floating Offerings Animations Container */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
              {floatingItems.map((item) => (
                <div
                  key={item.id}
                  className="absolute bottom-24 text-4xl animate-[bounce_1.5s_ease-out_infinite] opacity-0"
                  style={{
                    left: `${item.x}%`,
                    animation: "floatUp 1.5s forwards ease-out"
                  }}
                >
                  {item.icon}
                </div>
              ))}
            </div>

            {/* Top Level: Hanging Temple Bell */}
            <div className="w-full flex flex-col items-center pt-2 z-10">
              <button
                id="temple-bell-btn"
                onClick={handleRingBell}
                className={`relative focus:outline-none cursor-pointer ${
                  isBellRinging ? "animate-[wiggle_0.4s_ease-in-out_infinite]" : "hover:scale-105 active:scale-95"
                } transition-all duration-150`}
                title="Ring Bell"
              >
                {/* Brass Chain */}
                <div className="w-1.5 h-16 bg-gradient-to-r from-amber-600 to-yellow-500 mx-auto rounded-t" />
                {/* Hanging Bell Icon */}
                <div className="relative w-14 h-14 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-600 rounded-b-2xl shadow-lg border-t border-yellow-300 flex items-center justify-center">
                  <Bell className="w-7 h-7 text-yellow-950" />
                  {/* Bell Clapper */}
                  <div className={`absolute bottom-[-6px] w-3 h-3 bg-yellow-950 rounded-full mx-auto left-0 right-0 ${isBellRinging ? 'animate-[ping_0.5s_infinite]' : ''}`} />
                </div>
              </button>
              <span className="text-[10px] text-amber-500 tracking-wider uppercase mt-1 font-bold">{u.bellRingingTitle}</span>
            </div>

            {/* Center Sanctum: Shree Bijasan Mata Idol Silhouette & Radiant Lotus */}
            <div className="flex flex-col items-center justify-center flex-1 my-4 z-10">
              
              {/* Sacred Golden Shrine Frame */}
              <div className="relative w-44 h-44 rounded-full border-4 border-double border-yellow-500/80 bg-stone-950/60 flex items-center justify-center p-3">
                <div className="absolute inset-0 bg-radial-gradient from-yellow-600/20 to-transparent pointer-events-none" />
                
                {/* Stylized Deity Visual */}
                <div className="text-center flex flex-col items-center justify-center">
                  {/* Glowing Lotus / Om Sacred Icon */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-orange-500 to-yellow-400 flex items-center justify-center text-white font-serif text-3xl font-extrabold shadow-lg animate-float">
                    ॐ
                  </div>
                  <div className="mt-2 text-stone-200 text-[10px] uppercase tracking-widest font-bold font-serif text-center max-w-[120px]">
                    {currentForm?.hindiName}
                  </div>
                </div>

                {/* Left Guardian Lion */}
                <div className="absolute left-[-24px] bottom-2 w-8 h-10 bg-yellow-600/90 rounded-l-md border border-yellow-400 flex flex-col justify-center items-center text-[10px] font-bold text-amber-950 shadow-md">
                  🦁
                  <span className="text-[7px] text-yellow-100 font-sans">{u.gateLions}</span>
                </div>
                
                {/* Right Guardian Lion */}
                <div className="absolute right-[-24px] bottom-2 w-8 h-10 bg-yellow-600/90 rounded-r-md border border-yellow-400 flex flex-col justify-center items-center text-[10px] font-bold text-amber-950 shadow-md">
                  🦁
                  <span className="text-[7px] text-yellow-100 font-sans">{u.gateLions}</span>
                </div>
              </div>

            </div>

            {/* Bottom Tray: Puja Thali with Flowers & Lit Diya */}
            <div className="w-full flex flex-col items-center z-10">
              
              {/* Brass Thali Plate */}
              <div className="relative w-48 h-10 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 rounded-full border-b-2 border-amber-900 flex items-center justify-around px-4 shadow-xl">
                
                {/* Flowers in plate */}
                <span className="text-lg">🌹</span>
                
                {/* The Diya */}
                <button
                  id="light-diya-shrine-btn"
                  onClick={handleLightDiya}
                  className="relative group -translate-y-4 focus:outline-none cursor-pointer"
                  title="Light Diya"
                >
                  {/* Brass Diya Body */}
                  <div className="w-12 h-6 bg-gradient-to-b from-amber-500 to-amber-800 rounded-b-full border-t border-yellow-400 shadow-md flex items-center justify-center">
                    {/* Oil wick */}
                    <div className="w-1 h-2 bg-stone-900 rounded-t" />
                  </div>
                  
                  {/* The Flame */}
                  {isDiyaGlowing && (
                    <div className="absolute top-[-16px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                      {/* Inner bright yellow core */}
                      <div className="w-3 h-5 bg-gradient-to-t from-yellow-300 via-orange-500 to-red-500 rounded-full animate-pulse filter blur-[1px] shadow-yellow-500 shadow-lg" />
                      {/* Outer flickering auric glow */}
                      <div className="absolute top-[-4px] w-6 h-8 bg-orange-500/40 rounded-full animate-ping pointer-events-none" />
                    </div>
                  )}
                </button>

                <span className="text-lg">🥥</span>
              </div>

              {/* Status prompt */}
              <p className="text-[10px] text-stone-400 mt-2 font-medium tracking-wide">
                {!isDiyaGlowing 
                  ? (lang === "hindi" ? "पूजा शुरू करने के लिए दीप या प्रसाद छुएं" : lang === "marathi" ? "पूजा सुरू करण्यासाठी दिवा किंवा प्रसाद स्पर्श करा" : "Click the central Diya or offering to start")
                  : (lang === "hindi" ? "अखंड दीप प्रज्वलित है" : lang === "marathi" ? "अखंड दिवा प्रज्वलित आहे" : "The sacred flame is glowing peacefully")}
              </p>
            </div>
            
          </div>

          {/* Devotional Stat Card */}
          <div className="mt-4 bg-stone-900 text-stone-100 px-5 py-2.5 rounded-full border border-stone-800 text-xs flex items-center gap-2 shadow-md">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>{u.diyaLitCount}: </span>
            <span className="font-mono text-amber-400 font-bold">{diyasLit.toLocaleString()}</span>
          </div>
        </div>

        {/* Right Column: Interaction Controls & Scripture Blessing */}
        <div className="lg:col-span-4 space-y-6 flex flex-col h-full">
          
          {/* Offerings Box */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100">
            <h4 className="font-serif text-lg font-bold text-stone-800 mb-3 pb-2 border-b border-orange-50 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              {u.pujathali}
            </h4>
            <p className="text-xs text-stone-500 mb-4 leading-relaxed">
              {lang === "hindi"
                ? "माँ बिजासन को पुष्प, प्रसाद या नारियल अर्पित करें। श्रद्धा भाव के साथ चढ़ाएं और उनका दिव्य आशीर्वाद प्राप्त करें।"
                : lang === "marathi"
                ? "बिजासन मातेला पुष्प, प्रसाद किंवा नारळ अर्पण करा. श्रद्धा भाव ठेवून अर्पण करा आणि त्यांचा दिव्य आशीर्वाद मिळवा."
                : "Click on a sacred offering below to present it to Ma Bijasan. Witness it float into the sanctum and receive her protective energy."}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {offerings.map((offering) => (
                <button
                  key={offering.id}
                  id={`offering-${offering.id}`}
                  onClick={() => handleOfferItem(offering)}
                  className="flex flex-col items-center justify-center p-4 rounded-2xl bg-orange-50/20 border border-orange-100 hover:border-orange-400 hover:bg-orange-50/60 transition-all duration-300 active:scale-95 cursor-pointer text-center group"
                >
                  <span className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {offering.icon}
                  </span>
                  <span className="font-serif text-xs font-bold text-stone-800">
                    {offering.name}
                  </span>
                  <span className="text-[9px] text-orange-600 mt-0.5 font-semibold">
                    {offering.hindiName}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick action button to light Diya */}
            <button
              id="light-diya-btn"
              onClick={handleLightDiya}
              className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md glow-saffron cursor-pointer"
            >
              <Flame className="w-4 h-4 animate-bounce" />
              {u.lightDiya}
            </button>
          </div>

          {/* Active Blessing Box / Scroll */}
          <div className="bg-orange-50/50 rounded-3xl p-6 border-2 border-dashed border-orange-200 flex-1 flex flex-col justify-center relative overflow-hidden">
            
            {/* Backdrop spiritual watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
              <div className="text-9xl font-serif">ॐ</div>
            </div>

            {activeBlessing ? (
              <div className="relative text-center z-10 py-2">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-600 mb-3">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                </div>
                <h5 className="font-serif text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-3">
                  {lang === "hindi" ? "माँ का दिव्य आशीर्वाद पत्र" : lang === "marathi" ? "मातेचा दिव्य आशीर्वाद संदेश" : "Ma's Divine Blessing Scroll"}
                </h5>
                <p className="font-serif text-base md:text-lg font-bold text-orange-950 mb-3 px-2 leading-relaxed italic">
                  "{activeBlessing.sanskrit}"
                </p>
                <div className="w-12 h-0.5 bg-orange-300 mx-auto my-3" />
                <p className="text-xs text-stone-700 leading-relaxed italic px-3">
                  {activeBlessing.translation}
                </p>
                <button
                  id="reset-blessing-btn"
                  onClick={() => setActiveBlessing(null)}
                  className="mt-5 text-[10px] text-stone-400 hover:text-stone-600 font-bold uppercase tracking-widest flex items-center gap-1.5 mx-auto cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" /> {lang === "hindi" ? "आशीर्वाद हटाए" : lang === "marathi" ? "आशीर्वाद साफ करा" : "Clear Blessing"}
                </button>
              </div>
            ) : (
              <div className="text-center py-8 z-10">
                <AlertCircle className="w-10 h-10 text-orange-400 mx-auto mb-3 opacity-60" />
                <h5 className="font-serif text-sm font-bold text-stone-800 mb-1">
                  {lang === "hindi" ? "भक्ति अर्पण की प्रतीक्षा" : lang === "marathi" ? "भक्ती अर्पणाची प्रतीक्षा" : "Waiting for Devotion"}
                </h5>
                <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                  {lang === "hindi"
                    ? "माँ के चरणों में दीप जलाएं या प्रसाद चढ़ाएं, जिसके बाद शास्त्र सम्मत संस्कृत दिव्य आशीर्वाद प्राप्त होगा।"
                    : lang === "marathi"
                    ? "मातेच्या चरणी दिवा लावा किंवा प्रसाद अर्पण करा, त्यानंतर तुम्हाला शास्त्र संमत संस्कृत दिव्य आशीर्वाद मिळेल."
                    : "Present an offering or light a holy Diya above to receive a Sanskrit blessing scripture from the holy Mother."}
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Floating global notifications */}
      {offeringNotification && (
        <div className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 bg-stone-900 border border-orange-500/30 text-white px-5 py-4 rounded-2xl shadow-2xl max-w-md flex items-start gap-3 z-50 animate-[fadeIn_0.3s_ease-out]">
          <div className="p-1.5 rounded-lg bg-orange-500 text-white shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-orange-300 uppercase tracking-wider">
              {lang === "hindi" ? "दिव्य वरदान" : lang === "marathi" ? "दिव्य वरदान" : "Divine Blessing"}
            </p>
            <p className="text-xs text-stone-200 mt-1 leading-relaxed">{offeringNotification}</p>
          </div>
        </div>
      )}

      {/* Custom Keyframe animations style injected inline */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-220px) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-8deg); }
          75% { transform: rotate(8deg); }
        }
      `}</style>
    </section>
  );
}
