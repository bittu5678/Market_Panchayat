import React, { useState, useEffect } from "react";
import { STORE_CONFIG, Book } from "../config/storeConfig";
import {
  X,
  BookOpen,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileWarning,
  List,
  CheckCircle2,
  Lock,
} from "lucide-react";

interface BookSampleModalProps {
  bookId: string | null;
  onClose: () => void;
  onBuyBook: (bookId: string) => void;
}

const MIN_ZOOM = 75;
const MAX_ZOOM = 200;
const ZOOM_STEP = 25;

export const BookSampleModal: React.FC<BookSampleModalProps> = ({
  bookId,
  onClose,
  onBuyBook,
}) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [viewMode, setViewMode] = useState<"pages" | "contents">("pages");

  const book: Book | undefined = bookId
    ? STORE_CONFIG.books.find((b) => b.id === bookId)
    : undefined;

  const samplePages = book?.samplePages ?? [];
  const totalPages = samplePages.length;

  // Reset reader state cleanly whenever a different book opens
  useEffect(() => {
    setPageIndex(0);
    setZoom(100);
    setFailedImages({});
    setViewMode("pages");
  }, [bookId]);

  // Keyboard navigation: Escape to close, Left/Right arrows to change pages
  useEffect(() => {
    if (!bookId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setPageIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === "ArrowRight") {
        setPageIndex((prev) => Math.min(Math.max(0, totalPages - 1), prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bookId, totalPages, onClose]);

  if (!bookId || !book) return null;

  const safeIndex = Math.min(pageIndex, Math.max(0, totalPages - 1));
  const currentImage = samplePages[safeIndex];
  const isImageMissing = !currentImage || Boolean(failedImages[currentImage]);

  const handlePrevPage = () => {
    setPageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setPageIndex((prev) => Math.min(Math.max(0, totalPages - 1), prev + 1));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(MIN_ZOOM, prev - ZOOM_STEP));
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, prev + ZOOM_STEP));
  };

  const handleZoomReset = () => {
    setZoom(100);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/75 dark:bg-slate-950/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl h-[92vh] sm:h-[90vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
      >
        
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/90 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-400/15 border border-amber-300 dark:border-amber-400/30 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 id="sample-modal-title" className="text-sm sm:text-base font-extrabold text-[#0a1930] dark:text-white truncate">
                {book.title} — Sample Preview
              </h3>
              <p className="text-[11px] sm:text-xs text-amber-700 dark:text-amber-400 font-semibold truncate">
                {book.hindiTitle} · {book.edition}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Switch between Page Preview and Chapters Overview */}
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === "pages" ? "contents" : "pages"))}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-400 transition-colors cursor-pointer"
            >
              {viewMode === "pages" ? (
                <>
                  <List className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span className="hidden sm:inline">Chapters</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Sample Pages</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close sample preview"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#0a1930] dark:hover:text-white bg-white dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Reader Toolbar (Shown in Sample Pages Mode) */}
        {viewMode === "pages" && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/95 shrink-0">
            
            {/* Previous / Page Counter / Next */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={totalPages === 0 || safeIndex === 0}
                aria-label="Previous sample page"
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-[#0a1930] dark:text-slate-200 hover:border-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="hidden xs:inline sm:inline">Previous</span>
              </button>

              <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-[#0a1930] dark:text-amber-400 tabular-nums">
                {totalPages > 0 ? `Page ${safeIndex + 1} / ${totalPages}` : "0 Pages"}
              </span>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={totalPages === 0 || safeIndex >= totalPages - 1}
                aria-label="Next sample page"
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-[#0a1930] dark:text-slate-200 hover:border-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span className="hidden xs:inline sm:inline">Next</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Zoom In / Out / Reset Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= MIN_ZOOM || isImageMissing}
                aria-label="Zoom out"
                title="Zoom Out"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-[#0a1930] dark:text-slate-200 hover:border-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleZoomReset}
                disabled={isImageMissing}
                title="Reset Zoom to 100%"
                className="min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-bold text-[#0a1930] dark:text-slate-200 tabular-nums hover:border-amber-500 transition-colors cursor-pointer inline-flex items-center gap-1"
              >
                <span>{zoom}%</span>
                {zoom !== 100 && <RotateCcw className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
              </button>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= MAX_ZOOM || isImageMissing}
                aria-label="Zoom in"
                title="Zoom In"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-[#0a1930] dark:text-slate-200 hover:border-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* Main Viewport Area */}
        {viewMode === "pages" ? (
          <div className="flex-1 overflow-auto bg-slate-200/80 dark:bg-[#040a16] p-3 sm:p-6 select-none">
            {isImageMissing ? (
              /* Honest Empty / Missing Image State — No Fake or Placeholder Pages */
              <div className="h-full min-h-[280px] flex items-center justify-center">
                <div className="max-w-md w-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-amber-100 dark:bg-amber-400/15 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <FileWarning className="w-6 h-6" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[#0a1930] dark:text-white">
                    Sample Pages अभी उपलब्ध नहीं हैं
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>{book.title}</strong> का sample page image अभी missing या unavailable है। Purchase के बाद complete PDF आपके WhatsApp पर send की जाती है।
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full space-y-4">
                {/* Zoomable High-Resolution Sample Spread Frame (1536x1024 preserved uncropped) */}
                <div
                  className="mx-auto transition-[width,max-width] duration-200 ease-out"
                  style={{
                    width: `${zoom}%`,
                    maxWidth: `${Math.round(960 * (zoom / 100))}px`,
                  }}
                >
                  <div className="rounded-xl bg-white p-1.5 sm:p-2 shadow-[0_18px_45px_rgba(10,25,48,0.28)] dark:shadow-[0_22px_55px_rgba(0,0,0,0.85)] border border-slate-300 dark:border-slate-700">
                    <img
                      src={currentImage}
                      alt={`${book.title} — Inside Sample Pages`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [currentImage]: true,
                        }))
                      }
                      className="w-full h-auto object-contain rounded-lg block"
                    />
                  </div>
                </div>

                {/* Protected Preview Notice (No Download Option) */}
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 text-center shadow-xs">
                    <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>
                      {totalPages === 1
                        ? `${book.title} का Sample Preview (${book.stats.pages} की complete PDF purchase के बाद WhatsApp पर मिलेगी)।`
                        : `Sample Page ${safeIndex + 1} of ${totalPages} — ${book.title} (${book.stats.pages} की complete PDF WhatsApp पर मिलेगी)।`}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Chapters & Highlights View */
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-slate-50 dark:bg-slate-900">
            <div>
              <h4 className="text-base font-bold text-[#0a1930] dark:text-white mb-2">
                Book Overview — इस Book के बारे में
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                {book.shortDescription}
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold text-[#0a1930] dark:text-white mb-3">
                Table of Contents — मुख्य Chapters
              </h4>
              <div className="space-y-2.5">
                {book.sampleChapters.map((chapter) => (
                  <div
                    key={chapter.number}
                    className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-400 bg-amber-100 dark:bg-amber-400/10 px-2 py-0.5 rounded shrink-0">
                        Ch {chapter.number}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#0a1930] dark:text-white">{chapter.title}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-base font-bold text-[#0a1930] dark:text-white mb-3">
                इस Trading Book से आप क्या-क्या सीखेंगे?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {book.keyHighlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-950/50 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-6 py-3 sm:py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/95 shrink-0">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Offer Price:</span>
            <span className="text-xl sm:text-2xl font-black text-amber-700 dark:text-amber-400 tabular-nums">
              ₹{book.price}
            </span>
            <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 line-through tabular-nums">
              ₹{book.originalPrice}
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0a1930] dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBuyBook(book.id);
              }}
              className="flex-1 sm:flex-initial min-h-[42px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Buy This eBook (₹{book.price})</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
