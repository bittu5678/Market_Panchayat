import React, { useState, useEffect } from "react";
import { STORE_CONFIG } from "./config/storeConfig";
import { Navbar } from "./components/Navbar";
import { HeroSlider } from "./components/HeroSlider";
import { BooksSection } from "./components/BooksSection";
import { ComboOfferSection } from "./components/ComboOfferSection";
import { PaymentSection } from "./components/PaymentSection";
import { AboutSection } from "./components/AboutSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ReviewsSection } from "./components/ReviewsSection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { WhatsAppCheckoutModal } from "./components/WhatsAppCheckoutModal";
import { BookSampleModal } from "./components/BookSampleModal";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { ImportantNotePage } from "./components/ImportantNotePage";

const IMPORTANT_NOTE_PATHS = ["/important-note", "/disclaimer"];

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export default function App() {
  const [selectedBookId, setSelectedBookId] = useState<string>(STORE_CONFIG.comboOffer.id);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [sampleBookId, setSampleBookId] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const isImportantNoteView = IMPORTANT_NOTE_PATHS.includes(currentPath);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = isImportantNoteView
      ? `Important Note | ${STORE_CONFIG.brandName}`
      : `${STORE_CONFIG.brandName} - Premium Stock Market eBooks`;
  }, [isImportantNoteView]);

  const navigateHome = (sectionId?: string) => {
    const nextUrl = sectionId ? `/#${sectionId}` : "/";
    if (normalizePath(window.location.pathname) !== "/") {
      window.history.pushState({}, "", nextUrl);
      setCurrentPath("/");
    } else if (sectionId) {
      window.history.replaceState({}, "", nextUrl);
    }

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setTimeout(() => {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  };

  const navigateImportantNote = () => {
    if (normalizePath(window.location.pathname) !== "/important-note") {
      window.history.pushState({}, "", "/important-note");
      setCurrentPath("/important-note");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenOrder = (bookId?: string) => {
    if (bookId) {
      setSelectedBookId(bookId);
    }
    setIsCheckoutOpen(true);
  };

  const handleViewSample = (bookId: string) => {
    setSampleBookId(bookId);
  };

  const handleBuyFromSample = (bookId: string) => {
    setSampleBookId(null);
    setSelectedBookId(bookId);
    setIsCheckoutOpen(true);
  };

  const handleOpenCombo = () => {
    setSelectedBookId(STORE_CONFIG.comboOffer.id);
    setIsCheckoutOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 overflow-x-clip transition-colors duration-300">
      
      {/* Permanent Top Header */}
      <Navbar
        onOpenOrder={() => handleOpenOrder(STORE_CONFIG.comboOffer.id)}
        onComboClick={() => navigateHome("combo")}
        onNavigateSection={navigateHome}
      />

      {isImportantNoteView ? (
        <ImportantNotePage onBackHome={() => navigateHome()} />
      ) : (
        <>
          {/* Full-Width Hero Book Slider */}
          <HeroSlider
            onSelectBook={(bookId) => setSelectedBookId(bookId)}
            onOpenOrder={(bookId) => handleOpenOrder(bookId)}
          />

          {/* Main Homepage Sections */}
          <main className="flex-1">
            <BooksSection
              onBuyBook={(bookId) => handleOpenOrder(bookId)}
              onViewSample={handleViewSample}
            />

            <ComboOfferSection onBuyCombo={handleOpenCombo} />

            <PaymentSection
              selectedBookId={selectedBookId}
              onSelectBook={(id) => setSelectedBookId(id)}
            />

            <WhyChooseUs />

            <AboutSection />

            <ReviewsSection />

            <FaqSection />

            <ContactSection />
          </main>
        </>
      )}

      {/* Minimal Premium Footer */}
      <Footer
        onOpenImportantNote={navigateImportantNote}
        onNavigateSection={navigateHome}
      />

      {/* Modals & Floating Support */}
      <WhatsAppCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedItemId={selectedBookId}
        onSelectItem={(id) => setSelectedBookId(id)}
      />

      <BookSampleModal
        bookId={sampleBookId}
        onClose={() => setSampleBookId(null)}
        onBuyBook={handleBuyFromSample}
      />

      <FloatingWhatsApp />
    </div>
  );
}
