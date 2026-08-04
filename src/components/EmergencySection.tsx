import React, { useState } from 'react';
import { Phone, ShieldAlert, MapPin, Navigation, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';

export const EmergencySection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [landmark, setLandmark] = useState('Thika Road near Roysambu Stage');
  const [issue, setIssue] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [loading, setLoading] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<any | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const landmarks = [
    'Thika Road near Roysambu Power Station',
    'Roysambu Roundabout / TRM Mall Bypass',
    'Kasarani Underpass / Stadium Gate',
    'Mirema Drive / Kamiti Road Junction',
    'Garden City Mall Flyover',
    'Muthaiga Interchange / Pangani',
    'Kiambu Road Junction',
    'Other Location along Thika Road'
  ];

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });
        setLandmark(`GPS Coordinates: ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (Thika Rd Corridor)`);
        setIsLocating(false);
      },
      (err) => {
        console.error(err);
        alert("Unable to fetch GPS position. Please select a landmark manually.");
        setIsLocating(false);
      }
    );
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      alert("Please provide your phone number so our recovery driver can contact you.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || "Driver in Distress",
          phone,
          locationLandmark: landmark,
          vehicleDetails: vehicle || "Vehicle",
          issueDescription: issue || "Roadside breakdown recovery requested",
          coordinates: coords
        })
      });

      const data = await response.json();
      if (data.success) {
        setDispatchResult(data.dispatch);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit online dispatch. Please call 0703 906608 directly!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="emergency" className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-rose-950/90 via-neutral-900/95 to-neutral-950 border border-rose-800/60 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Background Image of Tow Truck pulling car on Thika Road */}
          <div className="absolute inset-0 z-0 opacity-25 mix-blend-luminosity">
            <img
              src="/src/assets/images/thika_road_tow_truck_1785873168185.jpg"
              alt="Breakdown Tow Truck Pulling Car on Thika Road Nairobi"
              className="w-full h-full object-cover object-center filter brightness-90 contrast-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-rose-950/40" />
          </div>

          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 text-xs font-bold uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />
                24/7 Roadside Assistance
              </div>

              <h2 className="text-3xl font-black text-white tracking-tight leading-tight">
                Stuck on Thika Superhighway or Roysambu?
              </h2>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                French Lion Garage operates a rapid mobile response unit and flatbed recovery truck stationed directly at <span className="text-amber-400 font-bold">Roysambu Power Plant</span>. Overheating, flat batteries, timing belt snaps, or accidents handled fast.
              </p>

              <div className="p-4 rounded-2xl bg-neutral-950/90 border border-neutral-800 space-y-2">
                <p className="text-[11px] uppercase font-bold text-neutral-400">Emergency Telephone Hotline</p>
                <a
                  href="tel:0703906608"
                  className="text-2xl font-black text-amber-400 hover:text-amber-300 flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-6 h-6 fill-amber-400/20" />
                  0703 906608
                </a>
                <p className="text-[10px] text-neutral-400">Average response time: 20 – 30 Minutes along Thika Road corridor.</p>
              </div>
            </div>

            {/* Right Column Dispatch Form or Result */}
            <div className="lg:col-span-7 clay-card p-6 shadow-xl">
              
              {!dispatchResult ? (
                <form onSubmit={handleDispatch} className="space-y-4 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                    <span className="font-bold text-white uppercase text-xs tracking-wider flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-rose-400" />
                      Quick Roadside Dispatch Request
                    </span>
                    <button
                      type="button"
                      onClick={handleUseLocation}
                      disabled={isLocating}
                      className="clay-btn-secondary px-2.5 py-1 text-[11px] font-semibold !text-rose-400 flex items-center gap-1"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {isLocating ? 'Fetching GPS...' : 'Use My GPS Location'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-400 font-medium mb-1">Your Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. David"
                        className="clay-input w-full px-3 py-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-400 font-medium mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07XX XXX XXX"
                        className="clay-input w-full px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-400 font-medium mb-1">Breakdown Location / Landmark *</label>
                    <select
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="clay-input w-full px-3 py-2 text-xs"
                    >
                      {landmarks.map((l, i) => (
                        <option key={i} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-400 font-medium mb-1">Vehicle Make / Model</label>
                      <input
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. Peugeot 308 or Toyota Rav4"
                        className="clay-input w-full px-3 py-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-400 font-medium mb-1">Issue / Problem</label>
                      <input
                        type="text"
                        value={issue}
                        onChange={(e) => setIssue(e.target.value)}
                        placeholder="e.g. Engine Overheating, Flat Tire, Dead Battery"
                        className="clay-input w-full px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="clay-btn-danger w-full py-3.5 text-xs flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "Dispatching Mobile Recovery Unit..." : "Dispatch Emergency Recovery Team Now"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-xs font-bold border border-rose-500/30">
                      Alert ID: {dispatchResult.id}
                    </span>
                    <h3 className="text-xl font-black text-white mt-2">Emergency Recovery Unit Dispatched!</h3>
                    <p className="text-xs text-neutral-300 max-w-sm mx-auto mt-1">
                      Our roadside mechanic unit at Roysambu Power Station has received your request for <span className="text-amber-400 font-bold">{dispatchResult.phone}</span>.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/254703906608?text=EMERGENCY%20DISPATCH%20ALERT%20(${dispatchResult.id})%3A%20I%20am%20stuck%20at%20${encodeURIComponent(dispatchResult.locationLandmark)}.%20My%20phone%20is%20${dispatchResult.phone}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Notify Recovery Unit via WhatsApp
                    </a>

                    <button
                      onClick={() => setDispatchResult(null)}
                      className="px-4 py-3 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-bold hover:bg-neutral-700"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
