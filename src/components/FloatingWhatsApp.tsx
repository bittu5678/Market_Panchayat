import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      <a
        href={`https://wa.me/${STORE_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(
          "नमस्ते धनंजय जी, मैं Market Panchayat ट्रेडिंग ईबुक्स के बारे में जानना चाहता हूँ।"
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="flex items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all duration-300 font-semibold text-xs sm:text-sm cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline">WhatsApp Help</span>
      </a>
    </div>
  );
};
