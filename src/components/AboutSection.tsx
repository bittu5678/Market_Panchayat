import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, Youtube, CheckCircle2, TrendingUp, ShieldCheck, HeartHandshake } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-900/60 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Brand Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md p-8 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl space-y-6 text-center">
              
              {/* Brand Logo & Icon */}
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/20">
                <TrendingUp className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  {STORE_CONFIG.brandName}
                </h3>
                <p className="text-sm font-semibold text-amber-400 mt-1">
                  {STORE_CONFIG.brandHindi}
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  संस्थापक एवं लेखक: <span className="text-white font-medium">{STORE_CONFIG.authorName}</span>
                </p>
              </div>

              {/* YouTube Channel Badge */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center gap-2 text-xs font-semibold text-slate-200">
                <Youtube className="w-5 h-5 text-red-500" />
                <span>YouTube ID: मार्केट पंचायत</span>
              </div>

              {/* Core Pillars */}
              <div className="space-y-2 text-left pt-2 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% हिंदी में व्यावहारिक ट्रेडिंग ज्ञान</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>बिना किसी भ्रामक वादों के वास्तविक प्राइस एक्शन</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>सटीक रिस्क-रिवॉर्ड और कैपिटल प्रोटेक्शन</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Mission and Story */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase">
              <HeartHandshake className="w-4 h-4" />
              <span>About Market Panchayat</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              हमारा मिशन: भारतीय रिटेल ट्रेडर्स को आत्मनिर्भर और अनुशासित बनाना
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                शेयर बाज़ार में 90% से अधिक नए ट्रेडर्स ज्ञान और सही मार्गदर्शन के अभाव में अपनी मेहनत की कमाई गंवा देते हैं। अक्सर बाज़ार में उपलब्ध किताबें कठिन अंग्रेजी भाषा और भारी-भरकम जार्गन्स से भरी होती हैं, जिन्हें एक आम व्यक्ति आसानी से नहीं समझ पाता।
              </p>
              <p>
                <strong>मार्केट पंचायत (Market Panchayat)</strong> की शुरुआत इसी समस्या को हल करने के लिए की गई थी। हमारा उद्देश्य स्टॉक मार्केट, कैंडलस्टिक पैटर्न्स और प्राइस एक्शन को एकदम सरल, आम बोलचाल की हिंदी भाषा में समझाना है ताकि कोई भी बिगिनर शुरुआत से लेकर एक सफल, अनुशासित और प्रॉफिटेबल ट्रेडर बन सके।
              </p>
              <p>
                ये तीनों ईबुक्स—<strong>Candlestick Mastery</strong>, <strong>Zero to Trader</strong>, और <strong>Trader Blueprint</strong>—वास्तविक मार्केट अनुभवों और वास्तविक चार्ट विश्लेषणों पर आधारित हैं।
              </p>
            </div>

            {/* Quick Metrics / Trust row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums">370+</span>
                <p className="text-xs text-slate-400 mt-1">व्यावहारिक पृष्ठ (Pages)</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">35+</span>
                <p className="text-xs text-slate-400 mt-1">कैंडलस्टिक पैटर्न्स</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 col-span-2 sm:col-span-1">
                <span className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums">100%</span>
                <p className="text-xs text-slate-400 mt-1">हिंदी में प्रैक्टिकल गाइड</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
