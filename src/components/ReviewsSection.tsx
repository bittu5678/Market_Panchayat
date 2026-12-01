import React from "react";
import { STORE_CONFIG, Review } from "../config/storeConfig";
import { Star, MessageSquareQuote, CheckCircle2 } from "lucide-react";

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400 uppercase mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Reader Impressions & Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1930] dark:text-white tracking-tight">
            Readers और Traders के Reviews
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            उन Readers का experience जिन्होंने Market Panchayat Books से Candlestick Patterns और Trading Basics सीखे।
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
            (Sample reader feedback template)
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STORE_CONFIG.reviews.map((rev: Review) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-lg space-y-4 transition-shadow"
            >
              <div className="space-y-3">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="text-sm font-bold text-[#0a1930] dark:text-white">{rev.name}</span>
                  <span className="text-[11px] text-slate-500">{rev.date}</span>
                </div>
                <p className="text-xs text-amber-700 dark:text-amber-400/90 font-medium">{rev.role}</p>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  <span>{rev.city}</span>
                  <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Reader</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
