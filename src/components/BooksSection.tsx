import React from "react";
import { STORE_CONFIG, Book } from "../config/storeConfig";
import { Eye, ShoppingBag, CheckCircle2, Sparkles } from "lucide-react";

interface BooksSectionProps {
  onBuyBook: (bookId: string) => void;
  onViewSample: (bookId: string) => void;
}

export const BooksSection: React.FC<BooksSectionProps> = ({
  onBuyBook,
  onViewSample,
}) => {
  return (
    <section id="books" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400 uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Books Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1930] dark:text-white tracking-tight">
            Market Panchayat Trading eBooks
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Market Panchayat की Trading Books Beginners के लिए specially तैयार की गई हैं। Real market charts और आसान Hindi में सीखें — हर Book सिर्फ ₹199 में।
          </p>
        </div>

        {/* 3 Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {STORE_CONFIG.books.map((book: Book) => (
            <div
              key={book.id}
              className="flex flex-col rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/40 shadow-sm hover:shadow-xl dark:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-amber-500/10 overflow-hidden group"
            >
              
              {/* Card Image Area with Preserved Exact Uploaded Cover */}
              <div className="relative p-6 bg-gradient-to-b from-slate-100 to-white dark:from-slate-950 dark:to-slate-900 flex justify-center items-center border-b border-slate-200 dark:border-slate-800/80">
                <div className="relative max-w-[240px] w-full rounded-xl overflow-hidden shadow-lg dark:shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={book.coverImage}
                    alt={`${book.title} Book Cover`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>

                {/* Tag Overlay */}
                <span className="absolute top-4 left-4 text-xs font-semibold text-amber-800 dark:text-amber-400 bg-white/95 dark:bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-300 dark:border-amber-500/30 shadow-xs">
                  {book.edition}
                </span>

                <span className="absolute top-4 right-4 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white/95 dark:bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 shadow-xs">
                  PDF
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between space-y-5 sm:space-y-6">
                
                {/* Book Titles & Metadata */}
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>{book.stats.pages}</span>
                    <span aria-hidden="true">·</span>
                    <span>{book.stats.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">WhatsApp Delivery</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0a1930] dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-base font-semibold text-amber-700 dark:text-amber-400/90 mt-0.5">
                    {book.hindiTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                    {book.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {book.shortDescription}
                  </p>

                  {/* Key Highlights Bullet List */}
                  <div className="mt-5 space-y-2 border-t border-slate-200 dark:border-slate-800/80 pt-4">
                    {book.keyHighlights.slice(0, 3).map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                  
                  {/* Price Row */}
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block mb-0.5">Offer Price</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold text-[#0a1930] dark:text-white tabular-nums">
                          ₹{book.price}
                        </span>
                        <span className="text-sm text-slate-400 dark:text-slate-500 line-through tabular-nums">
                          ₹{book.originalPrice}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/50 px-2.5 py-1 rounded-full">
                      80% OFF
                    </span>
                  </div>

                  {/* Buttons Row */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      onClick={() => onViewSample(book.id)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1930] dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>View Sample</span>
                    </button>

                    <button
                      onClick={() => onBuyBook(book.id)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" />
                      <span>Buy Now</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
