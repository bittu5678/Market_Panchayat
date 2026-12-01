import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, Phone, Mail, MapPin, ArrowUp, FileText } from "lucide-react";

interface FooterProps {
  onOpenImportantNote: () => void;
  onNavigateSection?: (sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenImportantNote,
  onNavigateSection,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        
        {/* Minimal 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Column 1: Market Panchayat Brand */}
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e)}
              className="inline-flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0a1930] to-[#132c54] dark:from-amber-400 dark:to-amber-600 flex items-center justify-center text-amber-400 dark:text-slate-950 shadow-md shrink-0">
                <BookOpen className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-base sm:text-lg font-extrabold text-[#0a1930] dark:text-white tracking-tight group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="block text-xs text-amber-700 dark:text-amber-400 font-semibold">
                  {STORE_CONFIG.brandHindi}
                </span>
              </div>
            </a>

            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-xs">
              Beginners के लिए आसान Hindi और English में Candlestick Patterns, Risk Management और practical Trading PDF Books।
            </p>
          </div>

          {/* Column 2: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#0a1930] dark:text-white uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={STORE_CONFIG.supportPhoneHref}
                  className="inline-flex items-center gap-2 py-0.5 text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{STORE_CONFIG.supportPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 py-0.5 text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{STORE_CONFIG.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 py-0.5 text-slate-600 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{STORE_CONFIG.location}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation & Important Note Page Link */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#0a1930] dark:text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              <li>
                <a
                  href="/#books"
                  onClick={(e) => handleLinkClick(e, "books")}
                  className="inline-flex items-center py-1 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                >
                  All Books
                </a>
              </li>
              <li>
                <a
                  href="/#combo"
                  onClick={(e) => handleLinkClick(e, "combo")}
                  className="inline-flex items-center py-1 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                >
                  Combo Offer
                </a>
              </li>
              <li>
                <a
                  href="/#payment"
                  onClick={(e) => handleLinkClick(e, "payment")}
                  className="inline-flex items-center py-1 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                >
                  Scan & Pay
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, "contact")}
                  className="inline-flex items-center py-1 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                >
                  Contact Support
                </a>
              </li>
            </ul>

            <div className="pt-1">
              <a
                href="/important-note"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenImportantNote();
                }}
                className="inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300 underline underline-offset-4 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Important Note</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-slate-500 dark:text-slate-400 text-xs">
          <p className="text-center sm:text-left">
            © 2026 {STORE_CONFIG.brandName}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="/important-note"
              onClick={(e) => {
                e.preventDefault();
                onOpenImportantNote();
              }}
              className="text-xs text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer"
            >
              Important Note
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#0a1930] dark:hover:text-white border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
