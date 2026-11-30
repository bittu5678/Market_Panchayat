import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { X, Copy, Check, MessageCircle, ShieldCheck, QrCode } from "lucide-react";
import { generateWhatsAppOrderUrl } from "../utils/whatsapp";

interface WhatsAppCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItemId: string;
  onSelectItem: (id: string) => void;
}

export const WhatsAppCheckoutModal: React.FC<WhatsAppCheckoutModalProps> = ({
  isOpen,
  onClose,
  selectedItemId,
  onSelectItem,
}) => {
  const [customerName, setCustomerName] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const isCombo = selectedItemId === STORE_CONFIG.comboOffer.id;
  const currentItem = isCombo
    ? {
        id: STORE_CONFIG.comboOffer.id,
        title: STORE_CONFIG.comboOffer.title,
        hindiTitle: STORE_CONFIG.comboOffer.hindiTitle,
        price: STORE_CONFIG.comboOffer.price,
        coverImage: STORE_CONFIG.books[1].coverImage,
      }
    : (() => {
        const found = STORE_CONFIG.books.find((b) => b.id === selectedItemId) || STORE_CONFIG.books[0];
        return {
          id: found.id,
          title: found.title,
          hindiTitle: found.hindiTitle,
          price: found.price,
          coverImage: found.coverImage,
        };
      })();

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(STORE_CONFIG.payment.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsAppUrl = generateWhatsAppOrderUrl({
    itemName: currentItem.title,
    itemHindiTitle: currentItem.hindiTitle,
    price: currentItem.price,
    customerName: customerName.trim() || undefined,
    transactionId: transactionId.trim() || undefined,
    selectedBookId: currentItem.id,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-amber-400" />
            <h3 id="checkout-modal-title" className="text-lg font-bold text-white">
              ऑर्डर एवं पेमेंट प्रक्रिया (Quick Checkout)
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Quick Item Switcher */}
          <div>
            <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold block mb-2">
              चयनित ईबुक (Choose Item):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STORE_CONFIG.books.map((b) => (
                <button
                  key={b.id}
                  onClick={() => onSelectItem(b.id)}
                  className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                    selectedItemId === b.id
                      ? "bg-slate-800 border-amber-400 text-white shadow-sm ring-1 ring-amber-400"
                      : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <p className="font-bold truncate">{b.title}</p>
                  <p className="text-amber-400 tabular-nums">₹{b.price}</p>
                </button>
              ))}
              <button
                onClick={() => onSelectItem(STORE_CONFIG.comboOffer.id)}
                className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                  isCombo
                    ? "bg-amber-950/50 border-amber-400 text-white shadow-sm ring-1 ring-amber-400"
                    : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <p className="font-bold text-amber-400 truncate">3-in-1 Combo</p>
                <p className="text-emerald-400 font-bold tabular-nums">₹{STORE_CONFIG.comboOffer.price}</p>
              </button>
            </div>
          </div>

          {/* Item Banner */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={currentItem.coverImage}
                alt={currentItem.title}
                className="w-12 h-16 object-contain rounded-md border border-slate-800"
              />
              <div>
                <span className="text-xs text-amber-400 font-semibold block">ऑर्डर आइटम</span>
                <h4 className="text-base font-bold text-white">{currentItem.title}</h4>
                <p className="text-xs text-slate-400">{currentItem.hindiTitle}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">कुल मूल्य</span>
              <span className="text-3xl font-extrabold text-amber-400 tabular-nums">
                ₹{currentItem.price}
              </span>
            </div>
          </div>

          {/* Payment QR and UPI details */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
            <div className="sm:col-span-5 flex flex-col items-center">
              <div className="w-40 p-2 bg-white rounded-xl shadow-lg border border-slate-200">
                <img
                  src={STORE_CONFIG.payment.qrCodeImage}
                  alt="PhonePe UPI QR Code"
                  className="w-full h-auto object-contain rounded"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1 text-center font-medium">
                PhonePe / GPay / Paytm से स्कैन करें
              </p>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div>
                <span className="text-xs text-slate-400 block mb-1">दुकानदार की UPI ID:</span>
                <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-900 border border-slate-700">
                  <span className="px-2 text-xs font-mono text-amber-300 truncate select-all flex-1">
                    {STORE_CONFIG.payment.upiId}
                  </span>
                  <button
                    onClick={handleCopyUpi}
                    className="px-2.5 py-1 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded transition-colors"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-300 space-y-1">
                <p className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-4 h-4 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center font-bold text-[10px]">1</span>
                  <span>QR स्कैन करें या UPI ID पर ₹{currentItem.price} भेजें।</span>
                </p>
                <p className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-4 h-4 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center font-bold text-[10px]">2</span>
                  <span>सफल पेमेंट का स्क्रीनशॉट लें।</span>
                </p>
                <p className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-4 h-4 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center font-bold text-[10px]">3</span>
                  <span>नीचे WhatsApp बटन दबाकर स्क्रीनशॉट भेजें।</span>
                </p>
              </div>
            </div>
          </div>

          {/* Optional Name & Txn ID Fields to help customer prefill message */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">
                आपका नाम (वैकल्पिक / Optional):
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="उदा. राहुल शर्मा"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">
                UTR / Trans Ref No (वैकल्पिक):
              </label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="12-अंकों का UPI संदर्भ नंबर"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          {/* Direct WhatsApp Verification Action */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 px-6 py-4 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-xl shadow-emerald-600/30 transition-all text-center"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Send Payment Screenshot on WhatsApp</span>
            </a>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>मैनुअल वेरिफिकेशन:</strong> कोई ऑटोमैटिक डिलीवरी बॉट नहीं है। ओनर खुद आपके स्क्रीनशॉट को बैंक से वेरीफाई करके 10-15 मिनट में ओरिजिनल PDF फाइल आपके WhatsApp पर भेजेंगे।
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
