import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { UspSection } from './components/UspSection';
import { ServicesGrid } from './components/ServicesGrid';
import { CatalogSection } from './components/CatalogSection';
import { PriceCalculator } from './components/PriceCalculator';
import { SpecialPackages } from './components/SpecialPackages';
import { ArtworkGuideSection } from './components/ArtworkGuideSection';
import { PortfolioTestimonials } from './components/PortfolioTestimonials';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [calculatorProductId, setCalculatorProductId] = useState<string>('stiker-label');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProductForCalculator = (productId: string) => {
    setCalculatorProductId(productId);
    scrollToSection('kalkulator');
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col text-neutral-900 selection:bg-amber-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenCalculator={() => scrollToSection('kalkulator')}
        onOpenUploadGuide={() => scrollToSection('panduan-file')}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreCatalog={() => scrollToSection('katalog')}
          onOpenCalculator={() => scrollToSection('kalkulator')}
        />

        {/* USP / 3 Keunggulan Utama */}
        <UspSection onLearnMore={() => scrollToSection('katalog')} />

        {/* Layanan Unggulan Cards */}
        <ServicesGrid
          onSelectCategory={() => scrollToSection('katalog')}
          onOpenCalculatorFor={handleSelectProductForCalculator}
        />

        {/* Interactive Price Calculator */}
        <PriceCalculator
          selectedProductId={calculatorProductId}
          onProductChange={(id) => setCalculatorProductId(id)}
        />

        {/* Digital Catalog Section */}
        <CatalogSection
          onSelectProductForCalculator={handleSelectProductForCalculator}
        />

        {/* Special Packages & Promotional Bundles */}
        <SpecialPackages />

        {/* Artwork Guide & Pre-Flight File Checker */}
        <ArtworkGuideSection />

        {/* Portfolio & Testimonials */}
        <PortfolioTestimonials />

        {/* FAQ Section */}
        <FAQSection />
      </main>

      {/* Footer & Location Map */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
