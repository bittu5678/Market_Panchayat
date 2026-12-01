import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group">
      <a
        href={`https://wa.me/${STORE_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(
          "नमस्ते Market Panchayat Team, मुझे Trading Books और Order के बारे में जानकारी चाहिए।"
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="w-12 h-12 sm:w-auto sm:h-auto flex items-center justify-center gap-2.5 sm:px-4 sm:py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all duration-300 font-semibold text-xs sm:text-sm cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-white shrink-0" />
        <span className="hidden sm:inline">WhatsApp Help</span>
      </a>
    </div>
  );
};
