import React from "react";
import { STORE_CONFIG, Book } from "../config/storeConfig";
import { Eye, ShoppingBag, CheckCircle2, BookOpen, Sparkles } from "lucide-react";

interface BooksSectionProps {
  onBuyBook: (bookId: string) => void;
  onViewSample: (bookId: string) => void;
}

export const BooksSection: React.FC<BooksSectionProps> = ({
  onBuyBook,
  onViewSample,
}) => {
  return (
    <section id="books" className="py-16 sm:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Books Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            प्रीमियम स्टॉक मार्केट और ट्रेडिंग ईबुक्स
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            वास्तविक मार्केट चार्ट्स और आसान हिंदी भाषा में लिखी गई 3 सबसे प्रभावशाली किताबें। हर किताब का मूल्य मात्र ₹199।
          </p>
        </div>

        {/* 3 Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {STORE_CONFIG.books.map((book: Book) => (
            <div
              key={book.id}
              className="flex flex-col rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 overflow-hidden group"
            >
              
              {/* Card Image Area with Preserved Exact Uploaded Cover */}
              <div className="relative p-6 bg-gradient-to-b from-slate-950 to-slate-900 flex justify-center items-center border-b border-slate-800/80">
                <div className="relative max-w-[240px] w-full rounded-xl overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={book.coverImage}
                    alt={`${book.title} Book Cover`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>

                {/* Tag Overlay */}
                <span className="absolute top-4 left-4 text-xs font-semibold text-amber-400 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/30">
                  {book.edition}
                </span>

                <span className="absolute top-4 right-4 text-xs font-semibold text-slate-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-800">
                  PDF
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-6">
                
                {/* Book Titles & Metadata */}
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <span>{book.stats.pages}</span>
                    <span aria-hidden="true">·</span>
                    <span>{book.stats.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-400 font-medium">WhatsApp Delivery</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-base font-semibold text-amber-400/90 mt-0.5">
                    {book.hindiTitle}
                  </p>
                  <p className="text-xs text-slate-400 font-medium mt-1">
                    {book.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {book.shortDescription}
                  </p>

                  {/* Key Highlights Bullet List */}
                  <div className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {book.keyHighlights.slice(0, 3).map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div className="space-y-4 pt-2 border-t border-slate-800/80">
                  
                  {/* Price Row */}
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">ऑफर प्राइस</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold text-white tabular-nums">
                          ₹{book.price}
                        </span>
                        <span className="text-sm text-slate-500 line-through tabular-nums">
                          ₹{book.originalPrice}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-2.5 py-1 rounded-full">
                      80% OFF
                    </span>
                  </div>

                  {/* Buttons Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => onViewSample(book.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-amber-400" />
                      <span>View Sample</span>
                    </button>

                    <button
                      onClick={() => onBuyBook(book.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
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
