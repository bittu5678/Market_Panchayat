import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { Copy, Check, QrCode, Smartphone, ArrowRight, ShieldCheck, MessageCircle, AlertCircle } from "lucide-react";
import { generateWhatsAppOrderUrl } from "../utils/whatsapp";

interface PaymentSectionProps {
  selectedBookId: string;
  onSelectBook: (id: string) => void;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({
  selectedBookId,
  onSelectBook,
}) => {
  const [copied, setCopied] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(true);

  // Calculate current selected price
  const isCombo = selectedBookId === STORE_CONFIG.comboOffer.id;
  const currentItem = isCombo
    ? {
        name: STORE_CONFIG.comboOffer.title,
        hindi: STORE_CONFIG.comboOffer.hindiTitle,
        price: STORE_CONFIG.comboOffer.price,
      }
    : (() => {
        const found = STORE_CONFIG.books.find((b) => b.id === selectedBookId) || STORE_CONFIG.books[0];
        return {
          name: found.title,
          hindi: found.hindiTitle,
          price: found.price,
        };
      })();

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(STORE_CONFIG.payment.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsAppUrl = generateWhatsAppOrderUrl({
    itemName: currentItem.name,
    itemHindiTitle: currentItem.hindi,
    price: currentItem.price,
    selectedBookId,
  });

  return (
    <section id="payment" className="py-16 sm:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
            <QrCode className="w-4 h-4" />
            <span>Secure UPI Payment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            स्कैन करें और तुरंत पेमेंट करें (Scan & Pay)
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            PhonePe, Google Pay, Paytm या किसी भी UPI ऐप से स्कैन करके पेमेंट करें और स्क्रीनशॉट WhatsApp पर भेजें।
          </p>
        </div>

        {/* Step 1: Interactive Book Selection Bar */}
        <div className="mb-10 max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 text-center sm:text-left">
            चरण 1: आप कौन-सी ईबुक खरीदना चाहते हैं? (Select Item)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STORE_CONFIG.books.map((book) => (
              <button
                key={book.id}
                onClick={() => onSelectBook(book.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedBookId === book.id
                    ? "bg-slate-900 border-amber-400 shadow-md shadow-amber-500/20 ring-1 ring-amber-400"
                    : "bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-amber-400 truncate">
                    {book.edition}
                  </span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    ₹{book.price}
                  </span>
                </div>
                <p className="text-sm font-bold text-white truncate">{book.title}</p>
                <p className="text-xs text-slate-400 truncate">{book.hindiTitle}</p>
              </button>
            ))}

            {/* Combo Selection Pill */}
            <button
              onClick={() => onSelectBook(STORE_CONFIG.comboOffer.id)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCombo
                  ? "bg-amber-950/40 border-amber-400 shadow-md shadow-amber-500/30 ring-1 ring-amber-400"
                  : "bg-slate-900/50 border-amber-500/40 hover:border-amber-400 hover:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-emerald-400">
                  3 बुक्स कॉम्बो (Best)
                </span>
                <span className="text-sm font-extrabold text-amber-400 tabular-nums">
                  ₹{STORE_CONFIG.comboOffer.price}
                </span>
              </div>
              <p className="text-sm font-bold text-white truncate">All 3 Books Combo</p>
              <p className="text-xs text-slate-300 truncate">बचत ₹2,598</p>
            </button>
          </div>
        </div>

        {/* Payment Main Container (Split: QR Code Left, Instructions & Details Right) */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: PhonePe QR Code Display */}
            <div className="md:col-span-5 flex flex-col items-center">
              
              {/* QR Code Container */}
              <div className="relative w-full max-w-[280px] p-3 rounded-2xl bg-white shadow-2xl border-4 border-slate-800 flex flex-col items-center">
                {qrLoaded ? (
                  <img
                    src={STORE_CONFIG.payment.qrCodeImage}
                    alt="PhonePe UPI QR Code for Dhananjay Kumar"
                    referrerPolicy="no-referrer"
                    onError={() => setQrLoaded(false)}
                    className="w-full h-auto object-contain rounded-lg"
                  />
                ) : (
                  <div className="w-full h-64 flex flex-col items-center justify-center text-center p-4 bg-slate-100 rounded-lg text-slate-800">
                    <AlertCircle className="w-10 h-10 text-amber-600 mb-2" />
                    <p className="font-bold text-sm">Upload your UPI QR Code here</p>
                    <p className="text-xs text-slate-600 mt-1">UPI ID: {STORE_CONFIG.payment.upiId}</p>
                  </div>
                )}
              </div>

              {/* Verified Name Pill */}
              <div className="mt-3 text-center">
                <span className="text-xs font-medium text-slate-400">वेरीफाइड नाम (Name): </span>
                <span className="text-xs font-bold text-white">{STORE_CONFIG.payment.upiName}</span>
              </div>
            </div>

            {/* Right Column: UPI Details & Step Instructions */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Selected Item Summary Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">चयनित ईबुक (Selected Item):</span>
                  <span className="text-base font-bold text-white">{currentItem.name}</span>
                  {currentItem.hindi && (
                    <span className="text-xs text-amber-400 block mt-0.5">{currentItem.hindi}</span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">भुगतान राशि (Amount)</span>
                  <span className="text-2xl font-black text-amber-400 tabular-nums">
                    ₹{currentItem.price}
                  </span>
                </div>
              </div>

              {/* Copy UPI ID Box */}
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold block mb-2">
                  दुकानदार की UPI ID (Pay directly to this ID):
                </label>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="px-3 text-sm font-mono font-medium text-amber-300 truncate select-all flex-1">
                    {STORE_CONFIG.payment.upiId}
                  </span>
                  <button
                    onClick={handleCopyUpi}
                    aria-label="Copy UPI ID"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Accepted Apps */}
              <div>
                <p className="text-xs text-slate-400 mb-2 font-medium">
                  Pay using any UPI App (सभी UPI ऐप्स मान्य):
                </p>
                <div className="flex flex-wrap gap-2">
                  {STORE_CONFIG.payment.acceptedApps.map((app) => (
                    <span
                      key={app}
                      className="text-xs font-medium text-slate-300 bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-md"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Step by Step Instructions */}
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </span>
                  <span>ऊपर दिए गए QR कोड को किसी भी UPI ऐप से स्कैन करें या UPI ID कॉपी करके ₹{currentItem.price} ट्रांसफर करें।</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </span>
                  <span>पेमेंट सफल होने के बाद उसका <strong>स्क्रीनशॉट (जिसमें UTR / Trans No दिखे)</strong> लें।</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </span>
                  <span>नीचे दिए गए <strong>"Send Payment Screenshot on WhatsApp"</strong> बटन पर क्लिक करके स्क्रीनशॉट भेजें।</span>
                </div>
              </div>

              {/* Primary Action Button: WhatsApp Verification */}
              <div className="pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/40 hover:-translate-y-0.5 transition-all text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Send Payment Screenshot on WhatsApp</span>
                </a>
              </div>

              {/* Honest Manual Verification Notice */}
              <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-300/90 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>मैनुअल वेरिफिकेशन:</strong> आपके द्वारा स्क्रीनशॉट भेजे जाने के बाद, ओनर पेमेंट वेरीफाई करेंगे और 10-15 मिनट के अंदर ईबुक की PDF फाइल आपके WhatsApp पर भेज दी जाएगी।
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
