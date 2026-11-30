import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { MessageCircle, Mail, Youtube, Send, Sparkles, Clock, PhoneCall } from "lucide-react";
import { generateWhatsAppInquiryUrl } from "../utils/whatsapp";

export const ContactSection: React.FC = () => {
  const [inquiryText, setInquiryText] = useState("");

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const url = generateWhatsAppInquiryUrl(inquiryText || "नमस्ते, मुझे आपकी किताबों के बारे में जानकारी चाहिए।");
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-900/40 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Direct Support & Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            संपर्क करें (Contact & Support)
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            क्या आपके मन में कोई सवाल या शंका है? हम आपकी सहायता के लिए सदैव उपलब्ध हैं।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Direct channels */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsapp.phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all shadow-md group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-6 h-6 fill-emerald-400 text-slate-950" />
              </div>
              <div>
                <span className="text-xs text-emerald-400 font-semibold block">WhatsApp सपोर्ट</span>
                <span className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {STORE_CONFIG.whatsapp.displayNumber}
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  पेमेंट वेरिफिकेशन और तुरंत ईबुक डिलीवरी
                </p>
              </div>
            </a>

            {/* Email Card */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-sky-400 font-semibold block">ईमेल सहायता</span>
                <span className="text-base font-bold text-white">
                  {STORE_CONFIG.email}
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  किसी भी व्यावसायिक पूछताछ के लिए
                </p>
              </div>
            </div>

            {/* Support Hours Card */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-amber-400 font-semibold block">सहायता समय</span>
                <span className="text-sm font-bold text-white">
                  {STORE_CONFIG.whatsapp.supportHours}
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  औसतन जवाब का समय: 10 - 15 मिनट
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Quick Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 shadow-xl space-y-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">
                  सीधे WhatsApp पर मैसेज भेजें (Quick Inquiry)
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300">
                यदि आप किताब या पेमेंट के बारे में कुछ पूछना चाहते हैं, तो नीचे अपना संदेश लिखें और सीधे हमारे WhatsApp पर भेजें:
              </p>

              <form onSubmit={handleSendInquiry} className="space-y-4">
                <textarea
                  rows={4}
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                  placeholder="उदा. नमस्ते धनंजय जी, मैं बिगिनर हूँ, क्या यह ईबुक मेरे लिए सही रहेगी?"
                  className="w-full p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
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
