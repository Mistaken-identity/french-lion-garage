import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AiDiagnostic } from './components/AiDiagnostic';
import { CostEstimator } from './components/CostEstimator';
import { EmergencySection } from './components/EmergencySection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { LocationMap } from './components/LocationMap';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceTitle, setBookingServiceTitle] = useState('Routine Engine Oil & Filter Change Service');
  const [bookingCost, setBookingCost] = useState(5500);

  const handleOpenBooking = (serviceTitle?: string, cost?: number) => {
    if (serviceTitle) setBookingServiceTitle(serviceTitle);
    if (cost) setBookingCost(cost);
    setIsBookingOpen(true);
  };

  const handleScrollToAiDiag = () => {
    const el = document.getElementById('ai-diagnostics');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-amber-500 selection:text-neutral-950">
      {/* Header Bar */}
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onOpenAiDiag={handleScrollToAiDiag}
      />

      {/* Main Hero Banner */}
      <Hero
        onOpenBooking={() => handleOpenBooking()}
        onOpenAiDiag={handleScrollToAiDiag}
      />

      {/* Lazy Loaded Services Catalog */}
      <ServicesSection
        onSelectServiceForBooking={(title, cost) => handleOpenBooking(title, cost)}
      />

      {/* AI Car Doctor & Symptom Diagnostician */}
      <AiDiagnostic
        onBookService={(title, cost) => handleOpenBooking(title, cost)}
      />

      {/* Interactive KSh Repair Cost Calculator */}
      <CostEstimator
        onBookEstimatedPackage={(title, cost) => handleOpenBooking(title, cost)}
      />

      {/* Emergency Breakdown Recovery Dispatch */}
      <EmergencySection />

      {/* Google Reviews & Ratings */}
      <ReviewsSection />

      {/* Workshop Gallery Showcase */}
      <GallerySection />

      {/* Map, Directions & Hours */}
      <LocationMap />

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={bookingServiceTitle}
        preselectedCost={bookingCost}
      />
    </div>
  );
}
