import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, ShieldCheck, Heart, ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenPolicy: (tab: "terms" | "privacy" | "refund") => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-md">
                <BookOpen className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="block text-xs text-amber-400 font-medium">
                  {STORE_CONFIG.brandHindi}
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              भारतीय शेयर बाज़ार और कैंडलस्टिक्स को सरल हिंदी में सिखाने वाली सबसे भरोसेमंद डिजिटल ईबुक्स। शुरुआत शून्य से, मंज़िल फाइनेंशियल फ्रीडम तक।
            </p>

            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>UPI आईडी: <strong className="text-slate-300 font-mono">{STORE_CONFIG.payment.upiId}</strong></span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              क्विक नेविगेशन (Quick Links)
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#top" className="hover:text-amber-400 transition-colors">होमपेज (Home)</a>
              </li>
              <li>
                <a href="#books" className="hover:text-amber-400 transition-colors">सभी ईबुक्स (All Books)</a>
              </li>
              <li>
                <a href="#combo" className="hover:text-amber-400 transition-colors">3-इन-1 कॉम्बो ऑफर (₹399)</a>
              </li>
              <li>
                <a href="#payment" className="hover:text-amber-400 transition-colors">स्कैन एवं पे (Scan & Pay)</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">हमारे बारे में (About Us)</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-400 transition-colors">अक्सर पूछे जाने वाले सवाल (FAQs)</a>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              नीतियां एवं नियम (Legal Policies)
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenPolicy("terms")}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  नियम एवं शर्तें (Terms of Service)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy("refund")}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  डिजिटल डिलीवरी एवं रिफंड नीति
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy("privacy")}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  गोपनीयता नीति (Privacy Policy)
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-[11px] text-slate-500 block mb-1.5">स्वीकृत पेमेंट माध्यम:</span>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-400">
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">PhonePe</span>
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Google Pay</span>
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Paytm</span>
                <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">BHIM UPI</span>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer Warning */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] leading-relaxed text-slate-400 mb-8">
          <p>{STORE_CONFIG.disclaimer}</p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800 text-slate-500 text-[11px]">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Indian Traders
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
