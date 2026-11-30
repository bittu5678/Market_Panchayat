import React, { useState } from "react";
import { STORE_CONFIG } from "./config/storeConfig";
import { MinimalHeroSlider } from "./components/MinimalHeroSlider";
import { Navbar } from "./components/Navbar";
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
import { PolicyModal } from "./components/PolicyModal";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  const [selectedBookId, setSelectedBookId] = useState<string>(STORE_CONFIG.books[0].id);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [sampleBookId, setSampleBookId] = useState<string | null>(null);
  const [policyModal, setPolicyModal] = useState<{
    isOpen: boolean;
    tab: "terms" | "privacy" | "refund";
  }>({
    isOpen: false,
    tab: "terms",
  });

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

  const handleOpenPolicy = (tab: "terms" | "privacy" | "refund") => {
    setPolicyModal({ isOpen: true, tab });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* 
        MINIMAL, PREMIUM, IMAGE-FOCUSED HOMEPAGE
        Shows ONLY:
        1. Market Panchayat logo/name (small, at the top)
        2. One large uncropped book cover image at a time (4s auto loop)
        3. Price ₹199 below the image
        4. Subtle slider dots
        Strictly zero descriptions, zero paragraphs, zero promotional text, zero buy now buttons
      */}
      <MinimalHeroSlider onSelectBook={(bookId) => setSelectedBookId(bookId)} />

      {/* 
        SEPARATE BOOKS / BUY & PAYMENT SECTION
        Keeps all three book purchase options, UPI QR code, UPI ID, and WhatsApp manual order flow
      */}
      <div id="books-order" className="border-t border-slate-800">
        
        {/* Navigation for Books & Payment catalog */}
        <Navbar onOpenOrder={() => handleOpenOrder(selectedBookId)} />

        {/* Product Cards for all 3 books with View Sample & Buy Now */}
        <BooksSection
          onBuyBook={(bookId) => handleOpenOrder(bookId)}
          onViewSample={handleViewSample}
        />

        {/* 3-in-1 Combo Offer Section */}
        <ComboOfferSection onBuyCombo={handleOpenCombo} />

        {/* Dedicated Scan & Pay Payment Section with PhonePe QR & UPI ID */}
        <PaymentSection
          selectedBookId={selectedBookId}
          onSelectBook={(id) => setSelectedBookId(id)}
        />

        {/* Additional information sections */}
        <WhyChooseUs />
        <AboutSection />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />

        {/* Professional Footer */}
        <Footer onOpenPolicy={handleOpenPolicy} />
      </div>

      {/* Modals & Overlays */}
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

      <PolicyModal
        isOpen={policyModal.isOpen}
        initialTab={policyModal.tab}
        onClose={() => setPolicyModal({ isOpen: false, tab: "terms" })}
      />

      <FloatingWhatsApp />
    </div>
  );
}
