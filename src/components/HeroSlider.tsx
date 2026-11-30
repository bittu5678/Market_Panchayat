import React, { useState, useEffect, useRef } from "react";
import { STORE_CONFIG, Book } from "../config/storeConfig";
import { ChevronLeft, ChevronRight, ShoppingBag, Eye, ShieldCheck, CheckCircle2, Flame, ArrowRight } from "lucide-react";

interface HeroSliderProps {
  onBuyBook: (bookId: string) => void;
  onViewSample: (bookId: string) => void;
  onExploreCombo: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onBuyBook,
  onViewSample,
  onExploreCombo,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const slideCount = STORE_CONFIG.books.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play timer: 4.5 seconds per slide
  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, slideCount]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slideCount - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  };

  const currentBook: Book = STORE_CONFIG.books[currentSlide];

  return (
    <section
      id="top"
      aria-label="Featured eBooks Slider"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Trust Ribbon */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-8 text-xs sm:text-sm text-slate-300">
          <span className="flex items-center gap-1.5 text-amber-400 font-medium">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>सीमित समय ऑफर: केवल ₹199 प्रति ईबुक</span>
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>100% शुद्ध हिंदी में सम्पूर्ण गाइड</span>
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>WhatsApp पर त्वरित डिलीवरी</span>
          </span>
        </div>

        {/* Main Slider Carousel Card */}
        <div className="relative rounded-2xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-sm p-6 sm:p-8 lg:p-12">
          
          {/* Slide Content Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Book Details & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              
              {/* Badge & Edition */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/10 text-amber-400 border border-amber-400/20">
                  {currentBook.edition}
                </span>
                <span className="inline-flex items-center text-xs font-medium text-slate-400">
                  {currentBook.badge}
                </span>
              </div>

              {/* Title & Hindi Title */}
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  {currentBook.title}
                </h1>
                <p className="mt-2 text-xl sm:text-2xl font-semibold text-amber-400">
                  {currentBook.hindiTitle}
                </p>
                <p className="mt-1 text-sm sm:text-base text-slate-300 font-medium">
                  {currentBook.subtitle}
                </p>
              </div>

              {/* Short Description */}
              <p className="text-base text-slate-300 leading-relaxed">
                {currentBook.shortDescription}
              </p>

              {/* Key Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {currentBook.keyHighlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Price & Purchase Actions */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                
                {/* Price Tag */}
                <div className="flex items-baseline gap-3">
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                    ₹{currentBook.price}
                  </div>
                  <div className="text-lg text-slate-500 line-through tabular-nums">
                    ₹{currentBook.originalPrice}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-2 py-0.5 rounded">
                    80% छूट
                  </span>
                </div>

                {/* Primary & Secondary Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onBuyBook(currentBook.id)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Buy Now (₹{currentBook.price})</span>
                  </button>

                  <button
                    onClick={() => onViewSample(currentBook.id)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 rounded-xl transition-all cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-amber-400" />
                    <span>View Sample</span>
                  </button>
                </div>
              </div>

              {/* Delivery Note */}
              <p className="text-xs text-slate-400 pt-1">
                ⚡ पेमेंट के बाद WhatsApp पर 10-15 मिनट में सुरक्षित PDF फाइल प्राप्त करें।
              </p>
            </div>

            {/* Right Column: Exact Real Book Cover Image */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative group max-w-xs sm:max-w-sm w-full">
                
                {/* Glow ring */}
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-blue-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500" />
                
                {/* Image Container */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl p-2">
                  <img
                    src={currentBook.coverImage}
                    alt={`${currentBook.title} Book Cover`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[460px] object-contain rounded-xl shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  
                  {/* Subtle Badge Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-lg p-2.5 text-center">
                    <span className="text-xs font-medium text-amber-400">
                      {currentBook.stats.pages} · {currentBook.stats.language} · PDF Format
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Previous / Next Arrow Controls */}
          <button
            onClick={goToPrev}
            aria-label="Previous Slide"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 active:scale-95 z-20 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            aria-label="Next Slide"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 active:scale-95 z-20 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* 3 Navigation Indicator Dots */}
          <div className="flex items-center justify-center gap-3 pt-8">
            {STORE_CONFIG.books.map((book, idx) => (
              <button
                key={book.id}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${book.title}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentSlide === idx
                    ? "w-8 h-2.5 bg-gradient-to-r from-amber-400 to-amber-500 shadow-md shadow-amber-500/40"
                    : "w-2.5 h-2.5 bg-slate-700 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>

        </div>

        {/* Combo Promo Strip under Slider */}
        <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-slate-900/60 to-blue-950/40 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                तीनों ईबुक्स एक साथ चाहिए? <span className="text-amber-400">सुपर सेवर 3-इन-1 कॉम्बो ऑफर!</span>
              </p>
              <p className="text-xs text-slate-400">
                ₹2,997 की जगह मात्र <span className="font-bold text-emerald-400">₹399</span> में तीनों किताबें प्राप्त करें।
              </p>
            </div>
          </div>
          <button
            onClick={onExploreCombo}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>View 3-Book Combo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
