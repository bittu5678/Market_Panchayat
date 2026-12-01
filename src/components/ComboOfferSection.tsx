import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { Sparkles, CheckCircle2, ShoppingBag, ShieldCheck, Zap } from "lucide-react";

interface ComboOfferSectionProps {
  onBuyCombo: () => void;
}

export const ComboOfferSection: React.FC<ComboOfferSectionProps> = ({ onBuyCombo }) => {
  const combo = STORE_CONFIG.comboOffer;

  return (
    <section id="combo" className="py-16 sm:py-24 bg-white dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden border-t border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      
      {/* Decorative Gold Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Combo Offer Container */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-amber-950/30 border-2 border-amber-400/60 dark:border-amber-500/40 p-5 sm:p-10 lg:p-14 shadow-xl dark:shadow-2xl shadow-amber-500/10 relative overflow-hidden">
          
          {/* Top Ribbons */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-amber-400 text-slate-950 shadow-md shadow-amber-500/25 uppercase tracking-wide">
              <Sparkles className="w-4 h-4" />
              {combo.badge}
            </span>

            <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Limited Time Offer — आज ही Combo पाएं</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Details, Features & Price */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1930] dark:text-white tracking-tight leading-tight">
                  {combo.title}
                </h2>
                <p className="mt-2 text-xl sm:text-2xl font-bold text-amber-700 dark:text-amber-400">
                  {combo.hindiTitle}
                </p>
                <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  {combo.subtitle}
                </p>
              </div>

              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {combo.description}
              </p>

              {/* Feature Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {combo.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price Calculation Box */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Combo Offer (All 3 Books Together)</span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl sm:text-5xl font-black text-[#0a1930] dark:text-white tabular-nums">
                        ₹{combo.price}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded-full">
                        Complete Set
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 block">Instant Access</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      All 3 PDF eBooks
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2 border-t border-slate-200 dark:border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>तीनों Books के इस Mega Combo Bundle में सिर्फ <strong className="text-[#0a1930] dark:text-white">₹{combo.price}</strong> में All 3 Books पाएं!</span>
                </div>
              </div>

              {/* Buy Combo CTA */}
              <div className="pt-2">
                <button
                  onClick={onBuyCombo}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5 shrink-0" />
                  <span>Get All 3 Books Combo (₹{combo.price})</span>
                </button>
              </div>

            </div>

            {/* Right Column: Visual Showcase of All 3 Books stacked nicely */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-md flex items-center justify-center py-4 sm:py-6">
                
                {/* Book 1 (Left Tilt) */}
                <div className="w-[88px] sm:w-36 md:w-44 transform -rotate-12 translate-x-3 sm:translate-x-4 hover:-translate-y-2 transition-transform duration-300 z-10 shrink-0">
                  <img
                    src={STORE_CONFIG.books[0].coverImage}
                    alt={STORE_CONFIG.books[0].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-lg sm:rounded-xl shadow-xl dark:shadow-2xl border-2 border-slate-200 dark:border-slate-800"
                  />
                </div>

                {/* Book 2 (Center Hero Focus) */}
                <div className="w-[104px] sm:w-40 md:w-48 transform -translate-y-2 hover:-translate-y-4 transition-transform duration-300 z-20 shrink-0">
                  <img
                    src={STORE_CONFIG.books[1].coverImage}
                    alt={STORE_CONFIG.books[1].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-lg sm:rounded-xl shadow-2xl border-2 border-amber-500/70 dark:border-amber-500/60"
                  />
                </div>

                {/* Book 3 (Right Tilt) */}
                <div className="w-[88px] sm:w-36 md:w-44 transform rotate-12 -translate-x-3 sm:-translate-x-4 hover:-translate-y-2 transition-transform duration-300 z-10 shrink-0">
                  <img
                    src={STORE_CONFIG.books[2].coverImage}
                    alt={STORE_CONFIG.books[2].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-lg sm:rounded-xl shadow-xl dark:shadow-2xl border-2 border-slate-200 dark:border-slate-800"
                  />
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
