import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, Star, Heart, Wrench, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-neutral-950 font-black text-xl shadow-lg shadow-amber-500/20">
                🦁
              </div>
              <div>
                <span className="font-extrabold text-lg text-white uppercase tracking-tight">French Lion</span>
                <span className="text-xs ml-1.5 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">GARAGE</span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Nairobi’s premier auto repair garage specializing in Peugeot, Citroën, Renault & general vehicle diagnostics, engine maintenance, and 24/7 roadside recovery.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>4.6 / 5.0 (26 Google Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Lazy Loaded Services Catalogue</a></li>
              <li><a href="#ai-diagnostics" className="hover:text-amber-400 transition-colors">AI Vehicle Symptom Checker</a></li>
              <li><a href="#estimator" className="hover:text-amber-400 transition-colors">KSh Repair Cost Calculator</a></li>
              <li><a href="#emergency" className="hover:text-rose-400 transition-colors font-semibold">24/7 Emergency Dispatch</a></li>
              <li><a href="#reviews" className="hover:text-amber-400 transition-colors">Google Reviews & Ratings</a></li>
              <li><a href="#location" className="hover:text-amber-400 transition-colors">Map & Directions</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Location & Phone</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2 text-neutral-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Thika road Kenya power roysambu power plant, Nairobi</span>
              </p>
              <p className="text-[11px] text-amber-400 font-mono pl-6">Plus Code: QVMW+R5 Nairobi</p>
              
              <p className="flex items-center gap-2 text-neutral-300 pt-1">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:0703906608" className="font-bold text-white hover:text-amber-400 transition-colors">
                  0703 906608
                </a>
              </p>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Workshop Hours</h4>
            <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-800 text-xs space-y-2">
              <div className="flex justify-between items-center text-neutral-300 font-medium">
                <span>Mon - Sat</span>
                <span className="font-bold text-emerald-400">8:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between items-center text-neutral-400 border-t border-neutral-800 pt-1.5">
                <span>Sunday</span>
                <span className="font-bold text-rose-400">Closed</span>
              </div>
            </div>

            <a
              href="https://wa.me/254703906608?text=Hello%20French%20Lion%20Garage%2C%20I%20have%20an%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3">
          <p>© {new Date().getFullYear()} French Lion Garage, Roysambu Nairobi. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Official Google Maps Listed Business • QVMW+R5 Nairobi</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
