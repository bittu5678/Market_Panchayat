import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { BookOpen, Sparkles, Layers, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface NavbarProps {
  onOpenOrder: (bookId?: string) => void;
  onComboClick?: () => void;
  onNavigateSection?: (sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenOrder,
  onComboClick,
  onNavigateSection,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "All Books", href: "#books" },
    { label: "Scan & Pay", href: "#payment" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQs", href: "#faq" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href === "#home" || href === "#top" ? undefined : href.replace("#", "");
    if (onNavigateSection) {
      onNavigateSection(targetId);
      return;
    }
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleComboClick = () => {
    if (onComboClick) {
      onComboClick();
      return;
    }
    if (onNavigateSection) {
      onNavigateSection("combo");
      return;
    }
    const comboEl = document.getElementById("combo");
    if (comboEl) {
      comboEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBuyNowClick = () => {
    onOpenOrder();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#071329]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
      <div className="w-full max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        
        {/* Main Header Row */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-4 h-14 sm:h-[68px]">
          
          {/* Left: Market Panchayat Logo & Brand Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-1.5 sm:gap-2.5 text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 min-w-0 group"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0a1930] to-[#132c54] dark:from-amber-400 dark:to-amber-500 border border-amber-500/40 flex items-center justify-center text-amber-400 dark:text-slate-950 shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.25]" />
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-[13px] sm:text-lg lg:text-xl font-extrabold tracking-tight text-[#0a1930] dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors truncate">
                {STORE_CONFIG.brandName}
              </span>
              <span className="text-[9px] sm:text-[11px] font-semibold text-amber-700 dark:text-amber-400 tracking-wide">
                {STORE_CONFIG.brandHindi}
              </span>
            </div>
          </a>

          {/* Center: Clean Single-Line Nav Links (Desktop lg+) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-[#0a1930] dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-amber-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Theme Switcher + Combo Offer + Buy Now (₹199) Buttons */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Dark Mode active. Switch to Light Mode" : "Light Mode active. Switch to Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:min-h-[42px] sm:px-3 rounded-lg bg-slate-100 hover:bg-amber-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0a1930] dark:text-amber-400 transition-all cursor-pointer shrink-0"
            >
              {isDark ? (
                <>
                  <Moon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="hidden xl:inline text-xs font-bold text-slate-200">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="hidden xl:inline text-xs font-bold text-[#0a1930]">Light</span>
                </>
              )}
            </button>

            <button
              onClick={handleComboClick}
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[38px] sm:min-h-[42px] px-2 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm font-bold text-[#0a1930] bg-amber-400 hover:bg-amber-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-amber-400 rounded-lg shadow-sm border border-amber-500/40 dark:border-amber-400/50 transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">Combo</span>
              <span className="hidden sm:inline">Combo Offer</span>
            </button>

            <button
              onClick={handleBuyNowClick}
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[38px] sm:min-h-[42px] px-2 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm font-bold text-white bg-[#0a1930] hover:bg-[#122a4f] dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-slate-950 rounded-lg shadow-md shadow-slate-900/15 dark:shadow-amber-500/20 border border-amber-400/30 transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400 dark:text-slate-950 dark:fill-slate-950 shrink-0" />
              <span className="sm:hidden">Buy ₹199</span>
              <span className="hidden sm:inline">Buy Now (₹199)</span>
            </button>
          </div>

        </div>

        {/* Mobile/Tablet Secondary Compact Nav Strip (Accessible at 360px-1023px without hamburger menu) */}
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden flex items-center gap-2 overflow-x-auto py-2 border-t border-slate-100 dark:border-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center px-3 py-1 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-[#0a1930] dark:hover:text-amber-400 hover:border-amber-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
};
