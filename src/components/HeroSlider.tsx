import React, { useState, useEffect, useRef } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface HeroSliderProps {
  onSelectBook?: (bookId: string) => void;
  onOpenOrder?: (bookId: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onSelectBook, onOpenOrder }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const books = STORE_CONFIG.books;
  const slideCount = books.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Preload all 3 cover images for instant, smooth transitions
  useEffect(() => {
    books.forEach((b) => {
      const img = new Image();
      img.src = b.coverImage;
    });
  }, [books]);

  // Automatic 4-second infinite loop (pauses on hover or temporary manual interaction)
  useEffect(() => {
    if (isHoverPaused || isInteractionPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHoverPaused, isInteractionPaused, slideCount]);

  useEffect(() => {
    return () => {
      if (resumeRef.current) clearTimeout(resumeRef.current);
    };
  }, []);

  const pauseBrieflyAfterInteraction = () => {
    setIsInteractionPaused(true);
    if (resumeRef.current) clearTimeout(resumeRef.current);
    resumeRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
    }, 6000);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === 0 ? slideCount - 1 : prev - 1));
    pauseBrieflyAfterInteraction();
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slideCount);
    pauseBrieflyAfterInteraction();
  };

  const handleDotClick = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide(idx);
    pauseBrieflyAfterInteraction();
  };

  const currentBook = books[currentSlide];

  const handleBannerClick = () => {
    if (onSelectBook) onSelectBook(currentBook.id);
    if (onOpenOrder) onOpenOrder(currentBook.id);
  };

  return (
    <section
      id="home"
      aria-label="Market Panchayat Featured Book Banner Slider"
      className="w-full bg-slate-50 dark:bg-[#060f21] select-none overflow-hidden transition-colors duration-300"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
    >
      {/* Edge-to-Edge Full-Width Promotional Hero Banner */}
      <div
        onClick={handleBannerClick}
        className="relative w-full min-h-[62vh] md:h-[72vh] lg:h-[78vh] md:min-h-[540px] lg:min-h-[640px] max-h-[840px] overflow-hidden cursor-pointer group border-b border-slate-200 dark:border-amber-500/20"
      >
        {/* Slides Stack (Smooth Fade Transitions) */}
        {books.map((book, idx) => {
          const isActive = currentSlide === idx;

          return (
            <div
              key={book.id}
              aria-hidden={!isActive}
              className={`w-full h-full transition-all duration-700 ease-in-out ${
                isActive
                  ? "relative opacity-100 scale-100 z-10 pointer-events-auto"
                  : "absolute inset-0 opacity-0 scale-[1.01] z-0 pointer-events-none"
              }`}
            >
              {/* Layer 1: Edge-to-Edge Ambient Artwork Backdrop */}
              <img
                src={book.coverImage}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-10 dark:opacity-20 blur-2xl scale-110 pointer-events-none"
              />

              {/* Layer 2: Adaptive Light Ivory / Dark Deep Navy Promotional Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-slate-50/90 to-amber-50/85 dark:from-[#040b18]/95 dark:via-[#0a1d3d]/85 dark:to-[#040b18]/95 transition-colors duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-100/80 via-transparent to-white/60 dark:from-[#040b18] dark:via-transparent dark:to-[#040b18]/60" />

              {/* Layer 3: Subtle Gold Decorative Candlestick Grid Lines Across Full Width */}
              <svg
                className="absolute inset-0 w-full h-full opacity-[0.12] dark:opacity-[0.07] pointer-events-none"
                preserveAspectRatio="none"
                viewBox="0 0 1440 700"
                fill="none"
              >
                <defs>
                  <pattern id={`grid-${book.id}`} width="80" height="80" patternUnits="userSpaceOnUse">
                    <path d="M 80 0 L 0 0 0 80" stroke="#D97706" strokeWidth="0.75" />
                  </pattern>
                </defs>
                <rect width="1440" height="700" fill={`url(#grid-${book.id})`} />
                <path
                  d="M0 540 L180 480 L340 510 L520 390 L700 430 L920 260 L1140 310 L1440 120"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
              </svg>

              {/* Soft Gold Spotlight Glow Behind Right Cover */}
              <div className="hidden md:block absolute top-1/2 right-[15%] -translate-y-1/2 w-[520px] h-[520px] bg-amber-400/15 dark:bg-amber-400/12 rounded-full blur-3xl pointer-events-none" />

              {/* Layer 4: Responsive Foreground Composition (Vertical on Mobile, Two-Column on Tablet/Desktop) */}
              <div className="relative z-10 w-full max-w-7xl mx-auto h-full px-12 sm:px-14 lg:px-16 pt-5 pb-12 md:py-5 md:pb-8 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 md:gap-6 lg:gap-10">
                
                {/* Mobile Compact Header Title (Stacked neatly above cover on mobile < md) */}
                <div className="md:hidden text-center space-y-1 max-w-xs mx-auto shrink-0">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-amber-700 dark:text-amber-400/90">
                    {book.edition}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1930] dark:text-white tracking-tight leading-tight">
                    {book.title}
                  </h2>
                  <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
                    {book.hindiTitle}
                  </p>
                </div>

                {/* Desktop & Tablet Left Column: Balanced Title Column */}
                <div className="hidden md:flex flex-col justify-center items-start md:w-[44%] lg:w-[42%] shrink-0 space-y-3 lg:space-y-4">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-amber-700 dark:text-amber-400/90">
                    <span className="w-8 h-px bg-amber-600 dark:bg-amber-400" />
                    <span>Volume 0{idx + 1} · {book.edition}</span>
                  </div>

                  <h1
                    className="text-3xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#0a1930] dark:text-white leading-[1.08]"
                    style={{ textWrap: "balance" }}
                  >
                    {book.title}
                  </h1>

                  <p className="text-xl lg:text-3xl font-bold text-amber-700 dark:text-amber-400 tracking-wide">
                    {book.hindiTitle}
                  </p>

                  {/* Minimalist Gold Candlestick Artwork Accent */}
                  <div className="pt-1 flex items-center gap-3">
                    <div className="flex items-end gap-1.5 h-7 opacity-90 dark:opacity-80 shrink-0">
                      <span className="w-1.5 h-3.5 bg-rose-500/80 rounded-xs" />
                      <span className="w-1.5 h-5 bg-emerald-500/85 dark:bg-emerald-400/80 rounded-xs" />
                      <span className="w-1.5 h-4 bg-emerald-500/85 dark:bg-emerald-400/80 rounded-xs" />
                      <span className="w-1.5 h-7 bg-amber-500 dark:bg-amber-400 rounded-xs" />
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300 tracking-wider uppercase">
                      {book.subtitle}
                    </span>
                  </div>
                </div>

                {/* Right Side (Tablet/Desktop) / Center (Mobile): Large Uncropped Book Cover */}
                <div className="relative z-20 w-full md:w-[54%] lg:w-[56%] flex-1 md:h-full flex items-center justify-center min-h-0">
                  <div className="relative w-[84%] max-w-[310px] sm:max-w-[350px] md:w-[300px] lg:w-[400px] xl:w-[430px] md:max-w-none flex items-center justify-center">
                    {/* Ambient glow framing the large cover */}
                    <div className="absolute -inset-4 bg-gradient-to-b from-amber-400/20 to-blue-500/10 rounded-3xl blur-2xl group-hover:from-amber-400/30 transition-all duration-500 pointer-events-none" />

                    {/* Actual Original Book Cover Image: untouched colors, uncropped */}
                    <img
                      src={book.coverImage}
                      alt={`${book.title} - ${book.hindiTitle}`}
                      referrerPolicy="no-referrer"
                      className="relative w-full h-auto max-h-[54vh] md:max-h-[62vh] lg:max-h-[66vh] object-contain rounded-xl shadow-[0_20px_50px_rgba(10,25,48,0.22)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.95)] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

              </div>
            </div>
          );
        })}

        {/* Touch-Friendly Previous Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous Book Slide"
          className="absolute left-1.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white dark:bg-slate-950/75 dark:hover:bg-slate-900 border border-slate-300 dark:border-amber-400/40 hover:border-amber-500 dark:hover:border-amber-400 text-[#0a1930] dark:text-amber-300 dark:hover:text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Touch-Friendly Next Arrow */}
        <button
          onClick={handleNext}
          aria-label="Next Book Slide"
          className="absolute right-1.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white dark:bg-slate-950/75 dark:hover:bg-slate-900 border border-slate-300 dark:border-amber-400/40 hover:border-amber-500 dark:hover:border-amber-400 text-[#0a1930] dark:text-amber-300 dark:hover:text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Accessible Slider Indicator Dots */}
        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
          {books.map((book, idx) => (
            <button
              key={book.id}
              onClick={(e) => handleDotClick(idx, e)}
              aria-label={`View ${book.title}`}
              className="p-1.5 cursor-pointer flex items-center justify-center"
            >
              <span
                className={`block transition-all duration-300 rounded-full ${
                  currentSlide === idx
                    ? "w-7 sm:w-9 h-1.5 bg-amber-500 dark:bg-amber-400 shadow-sm shadow-amber-400/60"
                    : "w-2 h-1.5 bg-[#0a1930]/25 hover:bg-[#0a1930]/50 dark:bg-white/35 dark:hover:bg-white/65"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Action Strip Directly Beneath the Slider */}
      <div className="w-full py-3 sm:py-4 bg-white dark:bg-[#060f21] border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-center transition-colors duration-300">
        <button
          onClick={() => {
            if (onOpenOrder) onOpenOrder(STORE_CONFIG.comboOffer.id);
            else handleBannerClick();
          }}
          className="px-6 py-1 text-sm sm:text-base font-extrabold text-[#0a1930] hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 tracking-wide transition-colors cursor-pointer inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Special 3-Books Combo Offer</span>
        </button>
      </div>
    </section>
  );
};
