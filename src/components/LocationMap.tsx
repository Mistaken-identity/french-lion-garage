import React, { useState } from 'react';
import { MapPin, Navigation, Phone, ExternalLink, Clock, Compass, Shield } from 'lucide-react';

export const LocationMap: React.FC = () => {
  const [selectedOrigin, setSelectedOrigin] = useState('CBD');

  const originRoutes = [
    {
      name: 'Nairobi CBD / Town',
      distance: '11.5 km',
      time: '15 - 20 Mins',
      routeDesc: 'Drive along Thika Superhighway northbound. Pass Muthaiga & Garden City Mall. Take Exit 7 towards Roysambu / Kasarani. Turn right at Kenya Power Roysambu Substation.'
    },
    {
      name: 'Kasarani / Mwiki',
      distance: '3.2 km',
      time: '5 - 10 Mins',
      routeDesc: 'Drive along Kasarani-Mwiki Road towards Thika Superhighway underpass. Turn left near Roysambu Stage towards Kenya Power Plant.'
    },
    {
      name: 'Westlands / Parklands',
      distance: '13.8 km',
      time: '18 - 25 Mins',
      routeDesc: 'Take Forest Road or Ring Road Parklands onto Thika Superhighway northbound, then Exit 7 to Roysambu Power Plant.'
    },
    {
      name: 'Kiambu / Ruiru',
      distance: '12.0 km',
      time: '15 Mins',
      routeDesc: 'Drive southbound on Thika Superhighway, exit at Roysambu roundabout / TRM, loop under flyover to Kenya Power Substation.'
    }
  ];

  const currentRoute = originRoutes.find(r => r.name.includes(selectedOrigin)) || originRoutes[0];

  return (
    <section id="location" className="py-16 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-amber-400" />
            Location & Workshop Map
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            How to Find French Lion Garage
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            Conveniently situated right next to <span className="text-amber-400 font-semibold">Kenya Power Roysambu Power Plant</span> along Thika Road, Nairobi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive Map Visualizer Box */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between">
            
            {/* Map Frame Preview Container */}
            <div className="relative h-72 sm:h-96 w-full bg-neutral-900 overflow-hidden flex items-center justify-center">
              
              {/* Background Map Graphic Styling */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Vector Road Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-30 stroke-amber-500/40" strokeWidth="3" fill="none">
                <path d="M 0 100 Q 200 150, 400 200 T 800 250" className="stroke-amber-400" strokeWidth="6" />
                <path d="M 300 0 L 300 400" strokeDasharray="6,6" />
                <path d="M 500 0 L 500 400" strokeDasharray="6,6" />
              </svg>

              {/* Roysambu Garage Map Pin Indicator */}
              <div className="relative z-10 flex flex-col items-center animate-bounce">
                <div className="px-3 py-1.5 rounded-xl bg-neutral-950/90 border border-amber-500/80 text-amber-400 text-xs font-black shadow-2xl flex items-center gap-1.5">
                  <span className="text-base">🦁</span>
                  French Lion Garage (Roysambu)
                </div>
                <div className="w-4 h-4 bg-amber-500 rotate-45 -mt-2 border border-amber-300" />
              </div>

              {/* Nearby Landmark Tags */}
              <div className="absolute bottom-4 left-4 bg-neutral-900/90 border border-neutral-800 p-2.5 rounded-xl text-[11px] text-neutral-300 backdrop-blur-md space-y-1">
                <p className="font-bold text-amber-400">⚡ Landmark: Roysambu Power Plant</p>
                <p className="text-neutral-400">📍 Plus Code: QVMW+R5 Nairobi</p>
              </div>

              <a
                href="https://maps.google.com/?q=QVMW+R5+Nairobi+French+Lion+Garage"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-extrabold flex items-center gap-1.5 shadow-xl transition-all"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

            </div>

            {/* Directions Selector */}
            <div className="p-6 bg-neutral-950 border-t border-neutral-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-amber-400" />
                  Driving Directions Finder
                </span>
                <span className="text-amber-400">{currentRoute.distance} ({currentRoute.time})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {originRoutes.map((orig) => (
                  <button
                    key={orig.name}
                    onClick={() => setSelectedOrigin(orig.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedOrigin === orig.name || orig.name.includes(selectedOrigin)
                        ? 'bg-amber-500 text-neutral-950 font-bold'
                        : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                    }`}
                  >
                    From {orig.name.split('/')[0]}
                  </button>
                ))}
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-900 p-3 rounded-xl border border-neutral-800/80">
                {currentRoute.routeDesc}
              </p>
            </div>

          </div>

          {/* Details & Operating Hours Card */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="pb-4 border-b border-neutral-800">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Contact & Address</span>
                <h3 className="text-xl font-black text-white mt-1">French Lion Garage</h3>
                <p className="text-xs text-neutral-400 mt-1">Car Repair and Maintenance Service</p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Full Map Address</p>
                    <p className="text-neutral-400 text-[11px]">Thika road Kenya power roysambu power plant, Nairobi</p>
                    <p className="text-amber-400 text-[10px] font-mono mt-1">Google Plus Code: QVMW+R5 Nairobi</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Direct Garage Telephone</p>
                    <a href="tel:0703906608" className="text-amber-400 font-bold text-sm hover:underline">
                      0703 906608
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="font-bold text-white">Working Hours</p>
                    <div className="grid grid-cols-2 gap-2 text-[11px] mt-1">
                      <span className="text-neutral-400">Mon – Sat:</span>
                      <span className="font-bold text-emerald-400">8:00 AM – 6:00 PM</span>
                      <span className="text-neutral-400">Sunday:</span>
                      <span className="font-bold text-rose-400">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800">
              <a
                href="tel:0703906608"
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-xs shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 fill-neutral-950" />
                Call Workshop Reception: 0703 906608
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
