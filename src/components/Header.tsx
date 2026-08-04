import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Calendar, Shield, Menu, X, Sparkles, MessageCircle } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (serviceTitle?: string) => void;
  onOpenAiDiag: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenAiDiag }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  // Calculate dynamic open status based on Nairobi time (EAT, UTC+3)
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      // Adjust for EAT (UTC+3)
      const eatHour = (now.getUTCHours() + 3) % 24;
      const day = now.getUTCDay(); // 0 is Sunday

      if (day === 0) {
        setIsOpenNow(false); // Closed on Sundays
      } else {
        setIsOpenNow(eatHour >= 8 && eatHour < 18); // 8am to 6pm Mon-Sat
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800 text-white transition-all">
      {/* Top bar with contact & status info */}
      <div className="bg-neutral-950 text-neutral-300 text-xs py-2 px-4 border-b border-neutral-800/60">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <MapPin className="w-3.5 h-3.5" />
              Thika Road, Roysambu Power Plant, Nairobi
            </span>
            <span className="hidden md:inline text-neutral-600">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              Mon - Sat: 8:00 AM – 6:00 PM
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Status Badge */}
            <span
              id="live-status-badge"
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                isOpenNow
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80'
                  : 'bg-amber-950 text-amber-400 border border-amber-800/80'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {isOpenNow ? 'Open Now (Closes 6 PM)' : 'Closed • Opens 8 AM'}
            </span>

            <a
              href="tel:0703906608"
              className="flex items-center gap-1 font-bold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 fill-amber-400/20" />
              0703 906608
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center text-neutral-950 font-black shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <span className="text-xl tracking-tighter">🦁</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-white tracking-tight uppercase group-hover:text-amber-400 transition-colors">
                French Lion
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
                GARAGE
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-medium">
              Peugeot & Auto Repair Specialists • Nairobi
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300">
          <a href="#services" className="hover:text-amber-400 transition-colors">
            Services
          </a>
          <button
            onClick={onOpenAiDiag}
            className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition-colors font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20"
          >
            <Sparkles className="w-4 h-4" />
            AI Diagnostics
          </button>
          <a href="#estimator" className="hover:text-amber-400 transition-colors">
            Cost Estimator
          </a>
          <a href="#emergency" className="hover:text-amber-400 transition-colors text-rose-400">
            Emergency Dispatch
          </a>
          <a href="#reviews" className="hover:text-amber-400 transition-colors">
            Reviews (4.6 ★)
          </a>
          <a href="#location" className="hover:text-amber-400 transition-colors">
            Location
          </a>
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="https://wa.me/254703906608?text=Hello%20French%20Lion%20Garage%2C%20I%20would%20like%20to%20inquire%20about%20a%20car%20service."
            target="_blank"
            rel="noopener noreferrer"
            className="clay-btn-secondary flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold !text-emerald-400"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>

          <button
            id="header-book-btn"
            onClick={() => onOpenBooking()}
            className="clay-btn-primary flex items-center gap-2 px-4 py-2.5 text-xs"
          >
            <Calendar className="w-4 h-4" />
            Book Service
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-neutral-300 hover:text-white rounded-lg bg-neutral-800 border border-neutral-700"
          aria-label="Toggle Navigation Menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 py-4 space-y-3">
          <a
            href="#services"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-neutral-200 hover:text-amber-400 font-medium"
          >
            Services Catalog
          </a>
          <button
            onClick={() => {
              setIsMenuOpen(false);
              onOpenAiDiag();
            }}
            className="w-full text-left py-2 text-amber-400 font-semibold flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            AI Symptom Checker & Diagnosis
          </button>
          <a
            href="#estimator"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-neutral-200 hover:text-amber-400 font-medium"
          >
            Repair Cost Calculator
          </a>
          <a
            href="#emergency"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-rose-400 font-semibold"
          >
            Emergency Roadside Assistance
          </a>
          <a
            href="#reviews"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-neutral-200 hover:text-amber-400 font-medium"
          >
            Google Map Reviews (4.6 ★)
          </a>
          <a
            href="#location"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-neutral-200 hover:text-amber-400 font-medium"
          >
            Location & Directions
          </a>

          <div className="pt-3 border-t border-neutral-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl font-bold bg-amber-500 text-neutral-950 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Service Appointment
            </button>
            <a
              href="tel:0703906608"
              className="w-full py-3 rounded-xl font-bold bg-neutral-800 text-amber-400 border border-neutral-700 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call 0703 906608
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
