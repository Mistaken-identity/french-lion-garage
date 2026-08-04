import React from 'react';
import { Star, MapPin, Phone, Sparkles, Wrench, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAiDiag: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAiDiag }) => {
  return (
    <div className="relative bg-neutral-950 text-white overflow-hidden py-12 lg:py-20 border-b border-neutral-800">
      {/* Background Hero Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0 opacity-25 scale-105 transition-transform duration-1000">
        <img
          src="/src/assets/images/garage_hero_banner_1785850976432.jpg"
          alt="French Lion Garage Workshop Nairobi"
          className="w-full h-full object-cover object-center filter brightness-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines and Main CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Rating & Location Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#reviews"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold backdrop-blur-md hover:bg-amber-500/20 transition-all"
              >
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold">4.6 / 5</span>
                <span className="text-neutral-400">(29 Verified Reviews)</span>
              </a>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-800/80 text-neutral-300 border border-neutral-700/80 text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Thika Road, Roysambu Nairobi
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Nairobi’s Premier <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Auto Repair & Diagnostic</span> Garage
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
                Specialized Peugeot, European & General auto maintenance located right at the <span className="text-amber-400 font-semibold">Kenya Power Roysambu Plant, off Thika Road</span>. Computerized scanning, engine overhauls, brakes, and 24/7 roadside recovery.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-book-btn"
                onClick={onOpenBooking}
                className="clay-btn-primary px-6 py-3.5 text-sm flex items-center justify-center gap-2.5"
              >
                <Wrench className="w-4 h-4" />
                Book Service Appointment
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-ai-diag-btn"
                onClick={onOpenAiDiag}
                className="clay-btn-secondary px-6 py-3.5 text-sm flex items-center justify-center gap-2.5 !text-amber-400"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                AI Car Symptom Checker
              </button>
            </div>

            {/* Quick Guarantees / Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-neutral-800/80 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Peugeot & French Specs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent KSh Quotes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Emergency Towing 24/7</span>
              </div>
            </div>

          </div>

          {/* Right Column: Quick Garage Info Card */}
          <div className="lg:col-span-5">
            <div className="clay-card p-6 space-y-5">
              
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div>
                  <p className="text-xs uppercase font-bold text-amber-400 tracking-wider">Direct Hotline</p>
                  <a href="tel:0703906608" className="text-2xl font-black text-white hover:text-amber-400 transition-colors">
                    0703 906608
                  </a>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Phone className="w-6 h-6" />
                </div>
              </div>

              {/* Business Hours List */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-neutral-300 font-medium py-1">
                  <span>Monday - Saturday</span>
                  <span className="font-bold text-emerald-400">8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-neutral-400 py-1 border-t border-neutral-800/60">
                  <span>Sunday</span>
                  <span className="font-bold text-rose-400">Closed</span>
                </div>
              </div>

              {/* Exact Location Note */}
              <div className="bg-neutral-950/80 p-3.5 rounded-xl border border-neutral-800/80 text-xs text-neutral-300 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Thika Road, Nairobi</p>
                  <p className="text-neutral-400 text-[11px]">Directly at Kenya Power Roysambu Substation (Plus Code: QVMW+R5 Nairobi)</p>
                </div>
              </div>

              {/* Emergency Banner */}
              <a
                href="#emergency"
                className="block text-center p-3 rounded-xl bg-rose-950/50 border border-rose-800/50 hover:bg-rose-950/80 text-rose-300 text-xs font-bold transition-all"
              >
                🚨 Need Roadside Recovery on Thika Road? Click to Dispatch Now →
              </a>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
