import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, TrendingUp, ShieldCheck, Zap, Smartphone, Award, Sparkles } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="w-6 h-6 text-amber-400" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-emerald-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-sky-400" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-amber-400" />;
      case "Smartphone":
        return <Smartphone className="w-6 h-6 text-purple-400" />;
      case "Award":
        return <Award className="w-6 h-6 text-rose-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Why Choose Our eBooks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            मार्केट पंचायत ईबुक्स क्यों हैं खास?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            थ्योरी नहीं, बल्कि वास्तविक ट्रेडिंग अनुभव और सही रिस्क मैनेजमेंट से तैयार किया गया व्यावहारिक ज्ञान।
          </p>
        </div>

        {/* 6 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {STORE_CONFIG.whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all shadow-lg space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shadow-md">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
