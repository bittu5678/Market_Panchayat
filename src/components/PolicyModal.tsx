import React, { useState, useEffect } from "react";
import { X, ShieldCheck, AlertTriangle } from "lucide-react";
import { STORE_CONFIG } from "../config/storeConfig";

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "terms" | "privacy" | "refund";
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  isOpen,
  onClose,
  initialTab = "terms",
}) => {
  const [activeTab, setActiveTab] = useState<"terms" | "privacy" | "refund">(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <h3 className="text-sm sm:text-lg font-bold text-white truncate">
              Legal, Terms & Delivery Policy
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close policy modal"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-800 bg-slate-950/30 px-4 sm:px-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setActiveTab("terms")}
            className={`min-h-[42px] pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "terms"
                ? "border-amber-400 text-amber-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            नियम एवं शर्तें (Terms)
          </button>
          <button
            onClick={() => setActiveTab("refund")}
            className={`min-h-[42px] pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "refund"
                ? "border-amber-400 text-amber-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            डिलीवरी एवं रिफंड (Delivery & Refund)
          </button>
          <button
            onClick={() => setActiveTab("privacy")}
            className={`min-h-[42px] pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "privacy"
                ? "border-amber-400 text-amber-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            गोपनीयता नीति (Privacy Policy)
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[68vh] overflow-y-auto text-sm text-slate-300 leading-relaxed">
          
          {activeTab === "terms" && (
            <div className="space-y-4">
              <h4 className="font-bold text-white text-base">1. शैक्षणिक सामग्री एवं SEBI डिस्क्लेमर</h4>
              <p>
                मार्केट पंचायत (Market Panchayat) द्वारा प्रदान की जाने वाली सभी ईबुक्स केवल वित्तीय शिक्षा और चार्ट एनालिसिस सीखने के उद्देश्य से तैयार की गई हैं।
              </p>
              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  हम किसी भी प्रकार की स्टॉक टिप्स, कॉल, पुट, या निश्चित लाभ का वादा नहीं करते हैं। शेयर बाज़ार में ट्रेडिंग वित्तीय जोखिम के अधीन है।
                </span>
              </div>
              <h4 className="font-bold text-white text-base">2. बौद्धिक संपदा अधिकार</h4>
              <p>
                यह ईबुक्स कॉपीराइट द्वारा सुरक्षित हैं। खरीदार को केवल व्यक्तिगत अध्ययन के लिए डिजिटल कॉपी दी जाती है। बिना पूर्व अनुमति के इसे सार्वजनिक रूप से शेयर करना, री-सेल करना या इंटरनेट पर अपलोड करना गैर-कानूनी है।
              </p>
            </div>
          )}

          {activeTab === "refund" && (
            <div className="space-y-4">
              <h4 className="font-bold text-white text-base">1. मैनुअल वेरिफिकेशन एवं डिजिटल डिलीवरी</h4>
              <p>
                हमारी वेबसाइट किसी ऑटोमैटिक गेटवे का इस्तेमाल नहीं करती है। भुगतान सीधे PhonePe QR कोड अथवा UPI ID ({STORE_CONFIG.payment.upiId}) के माध्यम से लिया जाता है।
              </p>
              <p>
                जैसे ही आप पेमेंट का स्क्रीनशॉट हमारे अधिकृत WhatsApp नंबर पर भेजते हैं, ओनर द्वारा बैंक ट्रांसफर की पुष्टि की जाती है और 10 से 15 मिनट के अंदर हाई-क्वालिटी PDF फाइल आपके WhatsApp पर भेज दी जाती है।
              </p>
              <h4 className="font-bold text-white text-base">2. नॉन-रिफंडेबल डिजिटल सामग्री</h4>
              <p>
                चूँकि ईबुक एक डाउनलोड करने योग्य डिजिटल उत्पाद (PDF file) है, एक बार फाइल WhatsApp पर सफलतापूर्वक डिलीवर हो जाने के बाद यह नॉन-रिफंडेबल (Non-refundable) होती है। यदि डिलीवरी में कोई तकनीकी समस्या आती है, तो हमारी WhatsApp टीम तुरंत फाइल दोबारा भेजती है।
              </p>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="space-y-4">
              <h4 className="font-bold text-white text-base">1. उपयोगकर्ता डेटा की सुरक्षा</h4>
              <p>
                ऑर्डर प्रक्रिया के दौरान आपके द्वारा साझा किया गया आपका नाम या WhatsApp नंबर केवल आपकी खरीदी गई ईबुक भेजने और आवश्यक ग्राहक सहायता प्रदान करने के लिए इस्तेमाल किया जाता है।
              </p>
              <p>
                हम आपके डेटा को किसी भी तीसरे पक्ष (Third party) के साथ साझा या विक्रय नहीं करते हैं।
              </p>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-800 bg-slate-950/60 flex justify-end">
          <button
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer"
          >
            समझ गया (Understood)
          </button>
        </div>

      </div>
    </div>
  );
};
