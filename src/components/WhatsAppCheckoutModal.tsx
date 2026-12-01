import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { X, MessageCircle, ShieldCheck, QrCode } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
          <div className="flex items-center gap-2 min-w-0">
            <QrCode className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <h3 id="checkout-modal-title" className="text-base sm:text-lg font-bold text-[#0a1930] dark:text-white truncate">
              Quick Checkout — UPI Payment & WhatsApp
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0a1930] dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 max-h-[82vh] overflow-y-auto">
          
          {/* Quick Item Switcher */}
          <div>
            <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block mb-2">
              अपनी Trading Book चुनें (Choose Book):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STORE_CONFIG.books.map((b) => (
                <button
                  key={b.id}
                  onClick={() => onSelectItem(b.id)}
                  className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                    selectedItemId === b.id
                      ? "bg-amber-50 dark:bg-slate-800 border-amber-500 dark:border-amber-400 text-[#0a1930] dark:text-white shadow-sm ring-1 ring-amber-500 dark:ring-amber-400"
                      : "bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-[#0a1930] dark:hover:text-white"
                  }`}
                >
                  <p className="font-bold truncate">{b.title}</p>
                  <p className="text-amber-700 dark:text-amber-400 tabular-nums font-semibold">₹{b.price}</p>
                </button>
              ))}
              <button
                onClick={() => onSelectItem(STORE_CONFIG.comboOffer.id)}
                className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                  isCombo
                    ? "bg-amber-50 dark:bg-amber-950/50 border-amber-500 dark:border-amber-400 text-[#0a1930] dark:text-white shadow-sm ring-1 ring-amber-500 dark:ring-amber-400"
                    : "bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-[#0a1930] dark:hover:text-white"
                }`}
              >
                <p className="font-bold text-amber-700 dark:text-amber-400 truncate">3-in-1 Combo</p>
                <p className="text-emerald-700 dark:text-emerald-400 font-bold tabular-nums">₹{STORE_CONFIG.comboOffer.price}</p>
              </button>
            </div>
          </div>

          {/* Item Banner */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <img
                src={currentItem.coverImage}
                alt={currentItem.title}
                className="w-12 h-16 object-contain rounded-md border border-slate-200 dark:border-slate-800 shrink-0"
              />
              <div className="min-w-0">
                <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold block">Selected Book</span>
                <h4 className="text-sm sm:text-base font-bold text-[#0a1930] dark:text-white break-words">{currentItem.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{currentItem.hindiTitle}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Total Amount</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-700 dark:text-amber-400 tabular-nums">
                ₹{currentItem.price}
              </span>
            </div>
          </div>

          {/* Payment QR and UPI details */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
            <div className="sm:col-span-5 flex flex-col items-center">
              <div className="w-36 sm:w-40 p-2 bg-white rounded-xl shadow-md border border-slate-200">
                <img
                  src={STORE_CONFIG.payment.qrCodeImage}
                  alt="PhonePe UPI QR Code"
                  className="w-full h-auto object-contain rounded"
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 text-center font-medium">
                PhonePe / GPay / Paytm से Scan करें
              </p>
            </div>

            <div className="sm:col-span-7 space-y-3 min-w-0">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Official UPI ID:</span>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
                  <span className="px-2 py-0.5 text-xs font-mono font-bold text-[#0a1930] dark:text-amber-300 break-all sm:truncate select-all flex-1 min-w-0 text-center sm:text-left">
                    {STORE_CONFIG.payment.upiId}
                  </span>
                  <button
                    onClick={handleCopyUpi}
                    className="w-full sm:w-auto min-h-[38px] px-3 py-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <p className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0">1</span>
                  <span>QR scan करें या UPI ID पर ₹{currentItem.price} pay करें।</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0">2</span>
                  <span>Successful Payment का screenshot save करें।</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0">3</span>
                  <span>नीचे WhatsApp button पर click करके screenshot भेजें।</span>
                </p>
              </div>
            </div>
          </div>

          {/* Optional Name & Txn ID Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
                आपका Name (Optional):
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="उदा. Rahul Sharma"
                className="w-full min-h-[44px] px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
                UTR / Transaction Ref No (Optional):
              </label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="12-digit UPI Ref No"
                className="w-full min-h-[44px] px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          {/* Direct WhatsApp Verification Action */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] flex items-center justify-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-xl shadow-emerald-600/25 transition-all text-center"
            >
              <MessageCircle className="w-5 h-5 fill-white shrink-0" />
              <span>Send Payment Screenshot on WhatsApp</span>
            </a>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0a1930] dark:text-slate-200">Manual Verification:</strong> कोई automatic bot नहीं है — हमारी team आपके screenshot को verify करके 10-15 मिनट में original PDF file आपके WhatsApp पर भेजेगी।
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
