import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { Youtube, CheckCircle2, TrendingUp, HeartHandshake } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Brand Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg dark:shadow-2xl space-y-5 sm:space-y-6 text-center">
              
              {/* Brand Logo & Icon */}
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/20">
                <TrendingUp className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-[#0a1930] dark:text-white">
                  {STORE_CONFIG.brandName}
                </h3>
                <p className="text-sm font-semibold text-amber-700 dark:text-amber-400 mt-1">
                  {STORE_CONFIG.brandHindi}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  Founder & Author: <span className="text-[#0a1930] dark:text-white font-semibold">{STORE_CONFIG.authorName}</span>
                </p>
              </div>

              {/* YouTube Channel Badge */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Youtube className="w-5 h-5 text-red-500" />
                <span>YouTube: Market Panchayat</span>
              </div>

              {/* Core Pillars */}
              <div className="space-y-2 text-left pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>आसान Hindi और English में practical Trading knowledge</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>बिना किसी fake promises के real Price Action और Charts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>सही Risk Management और Capital Protection rules</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Mission and Story */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400 uppercase">
              <HeartHandshake className="w-4 h-4" />
              <span>About Market Panchayat</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0a1930] dark:text-white tracking-tight leading-tight">
              हमारा Mission: Beginners को Smart और Disciplined Trader बनाना
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                Stock Market में बहुत सारे Beginners सही knowledge और guidance की कमी की वजह से अपनी मेहनत के पैसे loss कर देते हैं। ज्यादातर books कठिन English और confusing terms से भरी होती हैं, जिन्हें समझना हर किसी के लिए आसान नहीं होता।
              </p>
              <p>
                <strong className="text-[#0a1930] dark:text-white">Market Panchayat</strong> की Trading Books Beginners के लिए specially तैयार की गई हैं। Concepts को Basic से Advanced तक आसान Hindi में समझाया गया है। Practical examples और step-by-step explanations की वजह से सीखना और भी आसान हो जाता है।
              </p>
              <p>
                ये तीनों PDF eBooks — <strong className="text-[#0a1930] dark:text-white">Candlestick Mastery</strong>, <strong className="text-[#0a1930] dark:text-white">Zero to Trader</strong> और <strong className="text-[#0a1930] dark:text-white">Trader Blueprint</strong> — real chart analysis और simple Trading rules पर based हैं।
              </p>
            </div>

            {/* Quick Metrics / Trust row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 tabular-nums">370+</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Practical Pages</p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-2xl sm:text-3xl font-black text-[#0a1930] dark:text-white tabular-nums">35+</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Candlestick Patterns</p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 shadow-xs col-span-2 sm:col-span-1">
                <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums">100%</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">आसान Hindi + English Guide</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
