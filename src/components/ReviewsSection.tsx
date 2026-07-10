import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Quote, Sparkles } from "lucide-react";
import { Language, ReviewData } from "../types";
import { getActiveTemple, getUiLabels } from "../data";

interface ReviewsSectionProps {
  lang: Language;
}

export default function ReviewsSection({ lang }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const activeTemple = getActiveTemple(lang);
  const u = getUiLabels(lang);

  // Load reviews from data + localStorage custom reviews specific to Sendhwa
  useEffect(() => {
    const storageKey = `bijasan_custom_reviews_sendhwa`;
    const savedCustom = localStorage.getItem(storageKey);
    if (savedCustom) {
      try {
        const parsedCustom: ReviewData[] = JSON.parse(savedCustom);
        setReviews([...parsedCustom, ...activeTemple.reviews]);
      } catch (e) {
        setReviews(activeTemple.reviews);
      }
    } else {
      setReviews(activeTemple.reviews);
    }
  }, [lang, activeTemple]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) return;

    const userReview: ReviewData = {
      author: newAuthor.trim(),
      isLocalGuide: false,
      rating: newRating,
      timeAgo: lang === "hindi" ? "अभी-अभी" : lang === "marathi" ? "आत्ताच" : "Just now",
      text: newText.trim()
    };

    const storageKey = `bijasan_custom_reviews_sendhwa`;
    const updatedCustom = [userReview];
    // Add existing custom reviews if any
    const savedCustom = localStorage.getItem(storageKey);
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        updatedCustom.push(...parsed);
      } catch (e) {}
    }

    localStorage.setItem(storageKey, JSON.stringify(updatedCustom));
    setReviews([userReview, ...reviews]);

    // Reset Form
    setNewAuthor("");
    setNewRating(5);
    setNewText("");
    setSuccessMsg(u.successReview || "Blessings! Your prayer has been recorded on the prayer wall.");
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  return (
    <section id="reviews" className="py-20 px-4 md:px-8 bg-orange-50/20 max-w-7xl mx-auto w-full">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-serif text-sm uppercase tracking-widest text-orange-600 font-bold mb-2">
          {lang === "hindi" ? "भक्तों की वाणी" : lang === "marathi" ? "भक्तांचे विचार" : "Devotee Voices"}
        </h2>
        <h3 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mb-4">
          {u.reviewsTitle}
        </h3>
        <p className="text-stone-600 leading-relaxed text-sm md:text-base">
          {u.reviewsSubtitle}
        </p>

        {/* Rating Overview Badge */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-2 mt-6 bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-100">
          <div className="flex gap-0.5 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-sans font-bold text-stone-800 text-sm">{activeTemple.ratingScore} / 5</span>
            <span className="text-xs text-stone-400 font-medium">• {u.ratingBasedOn} ({activeTemple.ratingCount.toLocaleString()}+ Reviews)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Grid Area: Devotee Review Cards */}
        <div className="lg:col-span-8 space-y-6 max-h-[750px] overflow-y-auto pr-2 scrollbar-thin">
          
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-orange-100/50 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden"
            >
              {/* Quote icon background decoration */}
              <Quote className="absolute top-4 right-4 w-12 h-12 text-orange-500/5 pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                    {rev.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h5 className="font-sans font-bold text-stone-800 text-sm leading-tight">{rev.author}</h5>
                      {rev.isLocalGuide && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-800 text-[9px] font-bold tracking-wider uppercase">
                          Local Guide
                        </span>
                      )}
                    </div>
                    {rev.isLocalGuide && (rev.reviewsCount || rev.photosCount) ? (
                      <p className="text-[10px] text-stone-400 mt-0.5 font-medium">
                        {rev.reviewsCount ? `${rev.reviewsCount} ${lang === "hindi" ? "रिव्यू" : lang === "marathi" ? "रिव्यू" : "reviews"}` : ""}
                        {rev.reviewsCount && rev.photosCount ? " • " : ""}
                        {rev.photosCount ? `${rev.photosCount} ${lang === "hindi" ? "तस्वीरें" : lang === "marathi" ? "फोटो" : "photos"}` : ""}
                      </p>
                    ) : (
                      <p className="text-[10px] text-stone-400 mt-0.5">
                        {lang === "hindi" ? "सत्यापित भक्त" : lang === "marathi" ? "सत्यापित भाविक" : "Verified Devotee"}
                      </p>
                    )}
                  </div>
                </div>

                {/* Rating and Time */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? "fill-amber-500 text-amber-500" : "text-stone-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium">{rev.timeAgo}</span>
                </div>

              </div>

              {/* Review Text */}
              <p className="text-stone-600 text-sm leading-relaxed italic pl-0 sm:pl-12">
                "{rev.text}"
              </p>
            </div>
          ))}

        </div>

        {/* Right Grid Area: Add Custom Review Form */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-orange-100 shadow-md">
          <h4 className="font-serif text-lg font-bold text-stone-800 mb-2 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-600" />
            {u.writePrayerWall}
          </h4>
          <p className="text-xs text-stone-500 mb-4 leading-relaxed">
            {u.prayerWallDesc}
          </p>

          <form onSubmit={handleSubmitReview} className="space-y-4">
            
            {/* Name Input */}
            <div>
              <label htmlFor="devotee-name" className="block text-xs font-semibold text-stone-700 mb-1">
                {u.devoteeName}
              </label>
              <input
                id="devotee-name"
                type="text"
                required
                placeholder={lang === "hindi" ? "जैसे: रमेश शर्मा" : lang === "marathi" ? "उदा: रमेश शर्मा" : "e.g., Ramesh Sharma"}
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-orange-100 text-sm focus:outline-none focus:border-orange-500 bg-orange-50/10"
              />
            </div>

            {/* Rating Selector */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {u.starRating}
              </label>
              <div className="flex gap-2 py-1">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setNewRating(starVal)}
                    className="cursor-pointer"
                    title={`Rate ${starVal} stars`}
                  >
                    <Star
                      className={`w-6 h-6 transition-transform duration-100 ${
                        starVal <= newRating
                          ? "fill-amber-500 text-amber-500 scale-105"
                          : "text-stone-200 hover:text-amber-200"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review text area */}
            <div>
              <label htmlFor="devotee-prayer" className="block text-xs font-semibold text-stone-700 mb-1">
                {u.yourPrayer}
              </label>
              <textarea
                id="devotee-prayer"
                required
                rows={4}
                placeholder={
                  lang === "hindi" 
                    ? "अपनी प्रार्थना या अनुभव साझा करें... जैसे: माँ बिजासन के पावन चरणों में कोटि-कोटि प्रणाम। मंदिर आकर असीम शांति मिली..." 
                    : lang === "marathi"
                    ? "आपली प्रार्थना किंवा अनुभव लिहा... उदा: मोठ्या बिजासन मातेच्या चरणी कोटी कोटी प्रणाम. दर्शन घेऊन खूप आनंद झाला..."
                    : "Write your experience or prayer... e.g. Visited the temple complex. The vibrations of Ma Badi Bijasani are deeply peaceful..."
                }
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-orange-100 text-sm focus:outline-none focus:border-orange-500 bg-orange-50/10 resize-none"
              />
            </div>

            {/* Success Alert */}
            {successMsg && (
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3 py-2.5 rounded-xl border border-emerald-100">
                <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              id="submit-review-btn"
              type="submit"
              className="w-full py-3 rounded-xl bg-stone-900 text-white hover:bg-orange-600 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
            >
              {u.submitPrayer}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
