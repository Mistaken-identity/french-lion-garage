import React, { useState, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';

// Lazy loading section components
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((module) => ({ default: module.ServicesSection }))
);
const AiDiagnostic = lazy(() =>
  import('./components/AiDiagnostic').then((module) => ({ default: module.AiDiagnostic }))
);
const CostEstimator = lazy(() =>
  import('./components/CostEstimator').then((module) => ({ default: module.CostEstimator }))
);
const EmergencySection = lazy(() =>
  import('./components/EmergencySection').then((module) => ({ default: module.EmergencySection }))
);
const ReviewsSection = lazy(() =>
  import('./components/ReviewsSection').then((module) => ({ default: module.ReviewsSection }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((module) => ({ default: module.GallerySection }))
);
const LocationMap = lazy(() =>
  import('./components/LocationMap').then((module) => ({ default: module.LocationMap }))
);
const BookingModal = lazy(() =>
  import('./components/BookingModal').then((module) => ({ default: module.BookingModal }))
);

// Claymorphic loading skeleton component
const SectionSkeleton: React.FC<{ height?: string }> = ({ height = 'h-80' }) => (
  <div className="py-12 bg-neutral-950 border-b border-neutral-800/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className={`clay-card ${height} p-8 flex flex-col justify-center items-center gap-4 animate-pulse`}>
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <div className="w-6 h-6 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
        </div>
        <div className="h-4 w-48 bg-neutral-800 rounded-full" />
        <div className="h-3 w-64 bg-neutral-800/60 rounded-full" />
      </div>
    </div>
  </div>
);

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
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <ServicesSection
          onSelectServiceForBooking={(title, cost) => handleOpenBooking(title, cost)}
        />
      </Suspense>

      {/* AI Car Doctor & Symptom Diagnostician */}
      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <AiDiagnostic
          onBookService={(title, cost) => handleOpenBooking(title, cost)}
        />
      </Suspense>

      {/* Interactive KSh Repair Cost Calculator */}
      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <CostEstimator
          onBookEstimatedPackage={(title, cost) => handleOpenBooking(title, cost)}
        />
      </Suspense>

      {/* Emergency Breakdown Recovery Dispatch */}
      <Suspense fallback={<SectionSkeleton height="h-72" />}>
        <EmergencySection />
      </Suspense>

      {/* Google Reviews & Ratings */}
      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <ReviewsSection />
      </Suspense>

      {/* Workshop Gallery Showcase */}
      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <GallerySection />
      </Suspense>

      {/* Map, Directions & Hours */}
      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <LocationMap />
      </Suspense>

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            preselectedService={bookingServiceTitle}
            preselectedCost={bookingCost}
          />
        </Suspense>
      )}
    </div>
  );
}
