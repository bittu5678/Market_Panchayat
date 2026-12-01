import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { Phone, Mail, MapPin, Send, Sparkles, Headphones } from "lucide-react";
import { generateWhatsAppInquiryUrl } from "../utils/whatsapp";

export const ContactSection: React.FC = () => {
  const [inquiryText, setInquiryText] = useState("");

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const url = generateWhatsAppInquiryUrl(
      inquiryText || "नमस्ते, मुझे Market Panchayat के order या PDF book के बारे में help चाहिए।"
    );
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400 uppercase mb-3">
            <Headphones className="w-3.5 h-3.5" />
            <span>{STORE_CONFIG.brandName} · Customer Support</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0a1930] dark:text-white tracking-tight">
            Need help with your order?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Payment, digital delivery या hard-copy shipment से जुड़ी सहायता के लिए हमसे संपर्क करें।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Clickable Phone, Clickable Email & Location */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card (Clickable tel: link) */}
            <a
              href={STORE_CONFIG.supportPhoneHref}
              className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-400/60 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-xs hover:shadow-md group min-h-[76px]"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold block">Phone Support</span>
                <span className="text-base sm:text-lg font-bold text-[#0a1930] dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors tabular-nums block mt-0.5">
                  {STORE_CONFIG.supportPhone}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Tap to call customer support directly
                </p>
              </div>
            </a>

            {/* Email Card (Clickable mailto: link) */}
            <a
              href={`mailto:${STORE_CONFIG.email}`}
              className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-400/60 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-xs hover:shadow-md group min-h-[76px]"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-200 dark:border-sky-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs text-sky-700 dark:text-sky-400 font-semibold block">Email Support</span>
                <span className="text-sm sm:text-base font-bold text-[#0a1930] dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors break-all block mt-0.5">
                  {STORE_CONFIG.email}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Tap to email for order or delivery help
                </p>
              </div>
            </a>

            {/* Location Card */}
            <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold block">Location</span>
                <span className="text-base font-bold text-[#0a1930] dark:text-white block mt-0.5">
                  {STORE_CONFIG.location}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {STORE_CONFIG.brandName} ({STORE_CONFIG.brandHindi})
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Quick WhatsApp Message Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl space-y-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-[#0a1930] dark:text-white">
                  Direct WhatsApp पर Message भेजें (Quick Inquiry)
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                अगर आपको Books, Payment या Delivery के बारे में कुछ पूछना है, तो नीचे अपना message लिखें और सीधे WhatsApp पर भेजें:
              </p>

              <form onSubmit={handleSendInquiry} className="space-y-4">
                <textarea
                  rows={4}
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                  placeholder="उदा. Hello, मैं Beginner हूँ — मुझे Order या Trading Book के बारे में जानकारी चाहिए।"
                  className="w-full p-3.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
