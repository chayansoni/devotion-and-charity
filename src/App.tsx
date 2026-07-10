import React, { useState, useEffect } from "react";
import { Compass, Flame, Landmark, MessageSquare, Menu, X, MapPin } from "lucide-react";
import TempleHero from "./components/TempleHero";
import VirtualDarshan from "./components/VirtualDarshan";
import HeritageInfo from "./components/HeritageInfo";
import ReviewsSection from "./components/ReviewsSection";
import VisitorGuide from "./components/VisitorGuide";
import { Language } from "./types";
import { getUiLabels } from "./data";

export default function App() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>("hindi");

  const u = getUiLabels(lang);

  // Monitor scroll to stick the navigation bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: u.navDarshan, href: "#virtual-darshan", icon: Flame },
    { name: u.navHistory, href: "#heritage-info", icon: Landmark },
    { name: u.navReviews, href: "#reviews", icon: MessageSquare },
    { name: u.navGuide, href: "#visitor-guide", icon: Compass },
  ];

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  const marqueeTexts = {
    hindi: "✧ जय माता दी ✧ जय माँ बड़ी बिजासन धाम सेंधवा की जय ✧ या देवी सर्वभूतेषु शक्ति-रूपेण संस्थिता नमस्तस्यै नमो नमः ✧ सतपुड़ा की कुलदेवी माँ बिजासणी आपकी मनोकामना पूर्ण करें ✧",
    marathi: "✧ जय माता दी ✧ जय मोठी बिजासन माता धाम सेंधवा की जय ✧ या देवी सर्वभूतेषु शक्ति-रूपेण संस्थिता नमस्तस्यै नमो नमः ✧ सातपुड्याची कुलदेवी मोठी बिजासणी माता आपल्या सर्व मनोकामना पूर्ण करोत ✧",
    english: "✧ JAY MATA DI ✧ HAIL BADI BIJASAN DHAM SENDHWA ✧ YA DEVI SARVABHUTESU SHAKTI RUPENA SAMSTHITA NAMASTASYAI NAMO NAMAH ✧ MAY MA BADI BIJASANI BLESS YOU WITH ETERNAL PEACE ✧"
  };

  const selectedMarquee = marqueeTexts[lang] || marqueeTexts["hindi"];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 flex flex-col font-sans scroll-smooth">
      
      {/* Sticky Header Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSticky || mobileMenuOpen
            ? "bg-stone-900/95 backdrop-blur-md shadow-lg border-b border-orange-500/20 py-3"
            : "bg-stone-950/20 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white font-serif text-lg font-bold shadow-md shadow-orange-950/20 group-hover:scale-105 transition-transform">
              ॐ
            </div>
            <div className="text-left hidden sm:block">
              <span className="block font-serif text-xs md:text-sm font-extrabold text-white leading-tight uppercase tracking-wider group-hover:text-orange-400 transition-colors">
                Badi Bijasan Dham
              </span>
              <span className="block text-[9px] md:text-[10px] text-orange-200/80 font-medium font-serif leading-none">
                {lang === "hindi" ? "सेंधवा (मध्य प्रदेश)" : lang === "marathi" ? "सेंधवा (मध्य प्रदेश)" : "Sendhwa, MP"}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="text-xs font-semibold tracking-wider text-stone-300 hover:text-orange-400 transition-colors duration-200 uppercase flex items-center gap-1.5"
              >
                <link.icon className="w-3.5 h-3.5 opacity-80" />
                {link.name}
              </a>
            ))}
          </div>

          {/* Language Mode segmented controls */}
          <div className="flex items-center gap-1 p-0.5 bg-stone-950 rounded-xl border border-stone-800">
            {(["hindi", "marathi", "english"] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1.5 rounded-lg text-[9px] md:text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  lang === l
                    ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                {l === "hindi" ? "हिन्दी" : l === "marathi" ? "मराठी" : "English"}
              </button>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:block shrink-0">
            <a
              href="#virtual-darshan"
              onClick={(e) => handleScrollToSection(e, "#virtual-darshan")}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:scale-[1.02] flex items-center gap-1.5 cursor-pointer animate-pulse"
            >
              <Flame className="w-3.5 h-3.5 fill-white" />
              {u.lightDiya}
            </a>
          </div>

          {/* Mobile Menu Toggle button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-300 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-stone-900 border-b border-stone-800 p-4 space-y-3 shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-850 text-stone-200 hover:text-orange-400 font-medium text-sm transition-colors duration-200"
              >
                <link.icon className="w-4 h-4 text-orange-500" />
                {link.name}
              </a>
            ))}
            <a
              href="#virtual-darshan"
              onClick={(e) => handleScrollToSection(e, "#virtual-darshan")}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 text-white text-xs font-bold uppercase tracking-wider text-center"
            >
              <Flame className="w-4 h-4 fill-white" />
              {u.lightDiya}
            </a>
          </div>
        )}
      </nav>

      {/* Main Page Content */}
      <main className="flex-1 mt-0">
        
        {/* 1. Hero & Ambient Chants Section */}
        <TempleHero lang={lang} />

        {/* Decorative Holy Marquee Ribbon */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700 py-3.5 text-white overflow-hidden whitespace-nowrap border-y border-orange-500 flex items-center select-none shadow-md">
          <div className="flex animate-[scrollMarquee_35s_linear_infinite] text-xs md:text-sm font-serif font-bold tracking-widest uppercase gap-8 shrink-0">
            <span>{selectedMarquee}</span>
            <span>{selectedMarquee}</span>
            <span>{selectedMarquee}</span>
          </div>
        </div>

        {/* 2. Interactive Darshan & Puja Portal */}
        <VirtualDarshan lang={lang} />

        {/* 3. Heritage & Historical Lore */}
        <HeritageInfo lang={lang} />

        {/* 4. Devotee Voice Wall & Testimonials */}
        <ReviewsSection lang={lang} />

        {/* 5. Visitor Practical Travel Guide */}
        <VisitorGuide lang={lang} />

      </main>

      {/* Divine Visual Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 px-4 md:px-8 border-t-2 border-stone-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Logo and Trademark */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white font-serif text-base font-bold">
                ॐ
              </div>
              <span className="font-serif font-bold text-white tracking-widest text-base uppercase">
                {lang === "hindi" ? "बड़ी बिजासन धाम सेंधवा" : lang === "marathi" ? "मोठी बिजासन धाम सेंधवा" : "Badi Bijasan Dham Sendhwa"}
              </span>
            </div>
            <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
              {u.footerDesc}
            </p>
          </div>

          {/* Quick links to sections */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider">
            <a href="#virtual-darshan" className="hover:text-orange-400 transition-colors">{u.navDarshan}</a>
            <span className="text-stone-850">•</span>
            <a href="#heritage-info" className="hover:text-orange-400 transition-colors">{u.navHistory}</a>
            <span className="text-stone-850">•</span>
            <a href="#reviews" className="hover:text-orange-400 transition-colors">{u.navReviews}</a>
            <span className="text-stone-850">•</span>
            <a href="#visitor-guide" className="hover:text-orange-400 transition-colors">{u.navGuide}</a>
          </div>

          {/* Location Badge */}
          <div className="flex items-center gap-2 bg-stone-900 border border-stone-850 px-4 py-2.5 rounded-xl text-xs">
            <MapPin className="w-4 h-4 text-orange-500" />
            <div className="text-left">
              <div className="text-[9px] text-stone-500 uppercase tracking-wider font-bold">
                {lang === "hindi" ? "धाम स्थान" : lang === "marathi" ? "धाम स्थान" : "Dham Location"}
              </div>
              <div className="text-stone-300 font-semibold font-serif text-[10px]">
                NH 3, Sendhwa, MP
              </div>
            </div>
          </div>

        </div>

        {/* Copyright disclaimer */}
        <div className="max-w-7xl mx-auto border-t border-stone-900 mt-10 pt-6 text-center text-[10px] text-stone-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 {lang === "hindi" ? "बड़ी बिजासन माता धाम सेंधवा यात्री गाइड" : lang === "marathi" ? "मोठी बिजासन माता धाम सेंधवा यात्रिक मार्गदर्शक" : "Badi Bijasan Mata Mandir Sendhwa Devotee Guide"}.</p>
          <p className="flex items-center gap-1">
            <span>{u.poweredBy}</span>
            <span className="text-red-600 animate-pulse">❤️</span>
            <span>{u.fromMP}</span>
          </p>
        </div>
      </footer>

      {/* Marquee and global styles */}
      <style>{`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .clip-arch {
          clip-path: ellipse(60% 100% at 50% 100%);
        }
      `}</style>
    </div>
  );
}
