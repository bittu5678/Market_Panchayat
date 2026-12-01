import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { Copy, Check, QrCode, ShieldCheck, MessageCircle, AlertCircle } from "lucide-react";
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
    <section id="payment" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400 uppercase mb-3">
            <QrCode className="w-4 h-4" />
            <span>Secure UPI Payment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1930] dark:text-white tracking-tight">
            Scan & Pay — तुरंत Payment करें
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            PhonePe, Google Pay, Paytm या किसी भी UPI app से QR code scan करके Payment करें और screenshot WhatsApp पर भेजें।
          </p>
        </div>

        {/* Step 1: Interactive Book Selection Bar */}
        <div className="mb-10 max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-3 text-center sm:text-left">
            Step 1: आप कौन-सी eBook लेना चाहते हैं? (Select Book)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STORE_CONFIG.books.map((book) => (
              <button
                key={book.id}
                onClick={() => onSelectBook(book.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedBookId === book.id
                    ? "bg-amber-50/70 dark:bg-slate-900 border-amber-500 dark:border-amber-400 shadow-md shadow-amber-500/15 ring-1 ring-amber-500 dark:ring-amber-400"
                    : "bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 truncate">
                    {book.edition}
                  </span>
                  <span className="text-sm font-bold text-[#0a1930] dark:text-white tabular-nums">
                    ₹{book.price}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#0a1930] dark:text-white truncate">{book.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{book.hindiTitle}</p>
              </button>
            ))}

            {/* Combo Selection Pill */}
            <button
              onClick={() => onSelectBook(STORE_CONFIG.comboOffer.id)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCombo
                  ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 dark:border-amber-400 shadow-md shadow-amber-500/20 ring-1 ring-amber-500 dark:ring-amber-400"
                  : "bg-white dark:bg-slate-900/50 border-amber-400/60 dark:border-amber-500/40 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-amber-50/40 dark:hover:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  3 Books Combo (Best)
                </span>
                <span className="text-sm font-extrabold text-amber-700 dark:text-amber-400 tabular-nums">
                  ₹{STORE_CONFIG.comboOffer.price}
                </span>
              </div>
              <p className="text-sm font-bold text-[#0a1930] dark:text-white truncate">All 3 Books Combo</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 truncate">Save ₹2,598</p>
            </button>
          </div>
        </div>

        {/* Payment Main Container (Split: QR Code Left, Instructions & Details Right) */}
        <div className="max-w-4xl mx-auto rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-lg dark:shadow-2xl p-4 sm:p-10 transition-colors duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            
            {/* Left Column: PhonePe QR Code Display (Always crisp white QR card for reliable scanning) */}
            <div className="md:col-span-5 flex flex-col items-center">
              
              {/* QR Code Container */}
              <div className="relative w-full max-w-[240px] sm:max-w-[280px] p-2.5 sm:p-3 rounded-2xl bg-white shadow-xl border-2 border-slate-200 dark:border-4 dark:border-slate-800 flex flex-col items-center">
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
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Verified UPI Name: </span>
                <span className="text-xs font-bold text-[#0a1930] dark:text-white">{STORE_CONFIG.payment.upiName}</span>
              </div>
            </div>

            {/* Right Column: UPI Details & Step Instructions */}
            <div className="md:col-span-7 space-y-5 sm:space-y-6 min-w-0">
              
              {/* Selected Item Summary Card */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">Selected Book:</span>
                  <span className="text-sm sm:text-base font-bold text-[#0a1930] dark:text-white break-words">{currentItem.name}</span>
                  {currentItem.hindi && (
                    <span className="text-xs text-amber-700 dark:text-amber-400 block mt-0.5 font-medium">{currentItem.hindi}</span>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">Payable Amount</span>
                  <span className="text-2xl font-black text-amber-700 dark:text-amber-400 tabular-nums">
                    ₹{currentItem.price}
                  </span>
                </div>
              </div>

              {/* Copy UPI ID Box */}
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block mb-2">
                  Official UPI ID (इस ID पर directly pay करें):
                </label>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-mono font-bold text-[#0a1930] dark:text-amber-300 break-all sm:truncate select-all flex-1 min-w-0 text-center sm:text-left">
                    {STORE_CONFIG.payment.upiId}
                  </span>
                  <button
                    onClick={handleCopyUpi}
                    aria-label="Copy UPI ID"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Accepted Apps */}
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  सभी UPI Apps से Payment कर सकते हैं:
                </p>
                <div className="flex flex-wrap gap-2">
                  {STORE_CONFIG.payment.acceptedApps.map((app) => (
                    <span
                      key={app}
                      className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-md"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Step by Step Instructions */}
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </span>
                  <span>ऊपर दिए गए QR code को किसी भी UPI app से scan करें या UPI ID copy करके ₹{currentItem.price} pay करें।</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </span>
                  <span>Payment complete होने के बाद उसका <strong>Screenshot (जिसमें UTR / Transaction ID दिखे)</strong> save कर लें।</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </span>
                  <span>नीचे दिए गए <strong>"Send Payment Screenshot on WhatsApp"</strong> button पर click करके screenshot भेजें।</span>
                </div>
              </div>

              {/* Primary Action Button: WhatsApp Verification */}
              <div className="pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/35 hover:-translate-y-0.5 transition-all text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-white shrink-0" />
                  <span>Send Payment Screenshot on WhatsApp</span>
                </a>
              </div>

              {/* Honest Manual Verification Notice */}
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/20 text-xs text-amber-900 dark:text-amber-300/90 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Manual Verification:</strong> आपका screenshot मिलने के बाद, हमारी team Payment verify करेगी और 10-15 मिनट के अंदर PDF eBook आपके WhatsApp पर भेज दी जाएगी।
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
