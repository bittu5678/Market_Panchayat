import React, { useState, useEffect, useRef } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, ChevronDown } from "lucide-react";

interface MinimalHeroSliderProps {
  onSelectBook?: (bookId: string) => void;
}

export const MinimalHeroSlider: React.FC<MinimalHeroSliderProps> = ({ onSelectBook }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const books = STORE_CONFIG.books;
  const slideCount = books.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Preload all 3 book cover images
  useEffect(() => {
    books.forEach((b) => {
      const img = new Image();
      img.src = b.coverImage;
    });
  }, [books]);

  // Start 4-second automatic interval
  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 4000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slideCount]);

  const handleDotClick = (idx: number) => {
    setCurrentSlide(idx);
    resetTimer();
  };

  const currentBook = books[currentSlide];

  const handleGoToBuy = () => {
    if (onSelectBook) {
      onSelectBook(currentBook.id);
    }
    const el = document.getElementById("books-order");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      aria-label="Market Panchayat Homepage"
      className="relative min-h-screen w-full bg-gradient-to-b from-slate-950 via-[#0a1122] to-slate-950 flex flex-col justify-between items-center px-4 sm:px-6 py-5 sm:py-7 overflow-hidden select-none"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* 1. Market Panchayat logo/name (small, at the top) */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between z-10 pt-1 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-sm shadow-amber-500/20">
            <BookOpen className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
          <span className="text-sm sm:text-base font-semibold tracking-wide text-white">
            {STORE_CONFIG.brandName}
          </span>
        </div>

        {/* Discreet link to separate Books/Buy section */}
        <a
          href="#books-order"
          className="text-xs sm:text-sm font-medium text-amber-400/90 hover:text-amber-300 transition-colors flex items-center gap-1 group py-1"
        >
          <span>Books & Payment</span>
          <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </a>
      </header>

      {/* 2. One large book cover image at a time (centered, sharp, uncropped) */}
      <div className="flex-1 flex items-center justify-center w-full max-w-2xl my-auto py-2 z-10">
        <div
          onClick={handleGoToBuy}
          className="relative cursor-pointer group flex items-center justify-center"
          title="Click to view details & buy"
        >
          {/* Subtle gold glow behind active book */}
          <div className="absolute -inset-3 bg-amber-500/10 rounded-2xl blur-xl group-hover:bg-amber-500/20 transition-all duration-500" />

          {/* Slider Frame */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800/80 bg-slate-950/50 p-2 sm:p-3 transition-transform duration-500 group-hover:scale-[1.01] flex items-center justify-center min-h-[380px] sm:min-h-[460px] md:min-h-[520px]">
            {books.map((book, idx) => (
              <img
                key={book.id}
                src={book.coverImage}
                alt={book.title}
                referrerPolicy="no-referrer"
                className={`max-h-[58vh] sm:max-h-[64vh] md:max-h-[68vh] lg:max-h-[72vh] w-auto max-w-full object-contain rounded-xl transition-all duration-700 ease-in-out ${
                  currentSlide === idx
                    ? "opacity-100 scale-100 relative z-10"
                    : "opacity-0 scale-[0.98] absolute inset-0 m-auto pointer-events-none z-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3. Price ₹199 below the image + subtle slider dots */}
      <div className="flex flex-col items-center gap-2.5 pb-2 sm:pb-4 z-10">
        {/* Strictly ONLY the price ₹199 */}
        <div
          onClick={handleGoToBuy}
          className="text-2xl sm:text-3xl font-extrabold text-amber-400 tabular-nums cursor-pointer hover:text-amber-300 transition-colors"
        >
          ₹199
        </div>

        {/* Subtle slider dots */}
        <div className="flex items-center gap-2">
          {books.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => handleDotClick(idx)}
              aria-label={`Show ${b.title}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === idx
                  ? "w-6 h-1.5 bg-amber-400 shadow-sm shadow-amber-400/50"
                  : "w-1.5 h-1.5 bg-slate-700 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Subtle indicator to separate Books & Payment section */}
      <a
        href="#books-order"
        aria-label="Scroll to Books & Payment section"
        className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors pb-1 flex items-center gap-1 z-10"
      >
        <span>View Books & Payment</span>
        <ChevronDown className="w-3 h-3 animate-bounce" />
      </a>
    </section>
  );
};
