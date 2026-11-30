import React from "react";
import { STORE_CONFIG, Book } from "../config/storeConfig";
import { X, BookOpen, CheckCircle2, ShoppingBag, Sparkles, FileText, Globe } from "lucide-react";

interface BookSampleModalProps {
  bookId: string | null;
  onClose: () => void;
  onBuyBook: (bookId: string) => void;
}

export const BookSampleModal: React.FC<BookSampleModalProps> = ({
  bookId,
  onClose,
  onBuyBook,
}) => {
  if (!bookId) return null;

  const book: Book | undefined = STORE_CONFIG.books.find((b) => b.id === bookId);
  if (!book) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
              ईबुक सैंपल और विषय-सूची (Book Sample Preview)
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sample preview"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Header Row: Cover thumbnail + Book Details */}
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
            <img
              src={book.coverImage}
              alt={book.title}
              referrerPolicy="no-referrer"
              className="w-28 sm:w-36 h-auto object-contain rounded-xl shadow-lg border border-slate-800 shrink-0 mx-auto sm:mx-0"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20">
                {book.edition}
              </span>
              <h3 id="sample-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
                {book.title}
              </h3>
              <p className="text-lg font-bold text-amber-400">{book.hindiTitle}</p>
              <p className="text-xs sm:text-sm text-slate-400">{book.subtitle}</p>

              {/* Stats badges */}
              <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-xs text-slate-300">
                <span className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>{book.stats.pages}</span>
                </span>
                <span className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
                  <Globe className="w-3.5 h-3.5 text-sky-400" />
                  <span>{book.stats.language}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>ईबुक के बारे में (Overview)</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              {book.shortDescription}
            </p>
          </div>

          {/* Table of Contents / Sample Chapters */}
          <div>
            <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>विषय-सूची और मुख्य अध्याय (Table of Contents)</span>
            </h4>

            <div className="space-y-2.5">
              {book.sampleChapters.map((chapter) => (
                <div
                  key={chapter.number}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded shrink-0">
                      Ch {chapter.number}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{chapter.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {chapter.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Learning Highlights */}
          <div>
            <h4 className="text-base font-bold text-white mb-3">
              इस ईबुक से आप क्या-क्या सीखेंगे?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {book.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 bg-slate-950/40 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-800 bg-slate-950/90">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate-400">ऑफर मूल्य:</span>
            <span className="text-2xl font-black text-amber-400 tabular-nums">₹{book.price}</span>
            <span className="text-sm text-slate-500 line-through tabular-nums">₹{book.originalPrice}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBuyBook(book.id);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Buy This eBook (₹{book.price})</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
