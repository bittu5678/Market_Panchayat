import React from "react";
import { STORE_CONFIG, Review } from "../config/storeConfig";
import { Star, MessageSquareQuote, CheckCircle2 } from "lucide-react";

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-slate-900/40 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Reader Impressions & Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            हमारे पाठकों और ट्रेडर्स की राय
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            वास्तविक पाठकों का अनुभव जिन्होंने मार्केट पंचायत ईबुक्स से कैंडलस्टिक और ट्रेडिंग सिस्टम सीखा।
          </p>
          <p className="text-xs text-slate-500 mt-1">
            (यह समीक्षाएँ सैंपल फीडबैक टेम्पलेट हैं जिन्हें <code>src/config/storeConfig.ts</code> में आसानी से एडिट किया जा सकता है)
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STORE_CONFIG.reviews.map((rev: Review) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-lg space-y-4"
            >
              <div className="space-y-3">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{rev.name}</span>
                  <span className="text-[11px] text-slate-500">{rev.date}</span>
                </div>
                <p className="text-xs text-amber-400/90 font-medium">{rev.role}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                  <span>{rev.city}</span>
                  <span className="text-emerald-400 flex items-center gap-1">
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
