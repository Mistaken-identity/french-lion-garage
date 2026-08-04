import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Car, Phone, User, CheckCircle2, X, MapPin, Printer, MessageCircle, Wrench } from 'lucide-react';
import { SERVICES_CATALOG } from '../data/services';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  preselectedCost?: number;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService = "Routine Engine Oil & Filter Change Service",
  preselectedCost = 5500
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleMake, setVehicleMake] = useState('Peugeot');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('2019');
  const [regNumber, setRegNumber] = useState('');
  const [serviceType, setServiceType] = useState(preselectedService);
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredTime, setPreferredTime] = useState('09:00 AM');
  const [pickupRequired, setPickupRequired] = useState(false);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !vehicleMake) {
      alert("Please fill in your name, phone number, and vehicle make.");
      return;
    }

    setLoading(true);

    try {
      const selectedObj = SERVICES_CATALOG.find(s => s.title === serviceType);
      const estCost = selectedObj ? Math.round((selectedObj.priceMinKsh + selectedObj.priceMaxKsh) / 2) : preselectedCost;

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          vehicleMake,
          vehicleModel,
          vehicleYear,
          regNumber,
          serviceType,
          preferredDate,
          preferredTime,
          notes,
          pickupRequired,
          estimatedCostKsh: estCost
        })
      });

      const data = await response.json();
      if (data.success) {
        setConfirmedBooking(data.booking);
      } else {
        alert(data.error || "Failed to submit booking.");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting booking request. Please call 0703 906608 directly.");
    } finally {
      setLoading(false);
    }
  };

  const timeSlots = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM',
    '01:30 PM', '02:30 PM', '03:30 PM', '04:30 PM'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="clay-card max-w-xl w-full p-6 text-white relative shadow-2xl my-8">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedBooking ? (
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-neutral-800 mb-5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">Book Service Appointment</h3>
                <p className="text-xs text-neutral-400">French Lion Garage • Roysambu Power Plant, Nairobi</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-neutral-500 z-10" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. John Kamau"
                      className="clay-input w-full pl-9 pr-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-2.5 text-neutral-500 z-10" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className="clay-input w-full pl-9 pr-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Make *</label>
                  <select
                    value={vehicleMake}
                    onChange={(e) => setVehicleMake(e.target.value)}
                    className="clay-input w-full px-2.5 py-2 text-xs"
                  >
                    <option value="Peugeot">Peugeot</option>
                    <option value="Citroën">Citroën</option>
                    <option value="Renault">Renault</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Nissan">Nissan</option>
                    <option value="Subaru">Subaru</option>
                    <option value="Volkswagen">Volkswagen</option>
                    <option value="BMW">BMW</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Model</label>
                  <input
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g. 508"
                    className="clay-input w-full px-2.5 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Year</label>
                  <input
                    type="text"
                    value={vehicleYear}
                    onChange={(e) => setVehicleYear(e.target.value)}
                    placeholder="2019"
                    className="clay-input w-full px-2.5 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Reg No.</label>
                  <input
                    type="text"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    placeholder="KDD 123A"
                    className="clay-input w-full px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-neutral-400 font-medium mb-1">Selected Service Package</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="clay-input w-full px-3 py-2 text-xs"
                >
                  {SERVICES_CATALOG.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} (KSh {s.priceMinKsh.toLocaleString()} - {s.priceMaxKsh.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Preferred Date (Mon - Sat)</label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="clay-input w-full px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Preferred Time Slot</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="clay-input w-full px-3 py-2 text-xs"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pickup Option */}
              <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-bold text-white text-xs">Request Pickup / Mobile Concierge?</p>
                  <p className="text-[11px] text-neutral-400">Available around Roysambu, Kasarani, Mirema & Muthaiga.</p>
                </div>
                <input
                  type="checkbox"
                  checked={pickupRequired}
                  onChange={(e) => setPickupRequired(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-neutral-400 font-medium mb-1">Special Notes / Symptoms</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Any specific requests or symptoms to mention to the mechanic..."
                  className="clay-input w-full p-2.5 text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="clay-btn-primary w-full py-3.5 text-xs flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? "Confirming Appointment..." : "Confirm & Reserve Appointment"}
              </button>

            </form>
          </div>
        ) : (
          /* Confirmation Receipt View */
          <div className="space-y-5 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-mono font-bold border border-amber-500/30">
                Ref ID: {confirmedBooking.id}
              </span>
              <h3 className="text-2xl font-black text-white mt-2">Appointment Reserved!</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto mt-1">
                Thank you <span className="text-amber-400 font-bold">{confirmedBooking.customerName}</span>. Your service booking is confirmed for <span className="text-white font-bold">{confirmedBooking.preferredDate}</span> at <span className="text-white font-bold">{confirmedBooking.preferredTime}</span>.
              </p>
            </div>

            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-left text-xs space-y-2">
              <div className="flex justify-between py-1 border-b border-neutral-800/80">
                <span className="text-neutral-400">Vehicle:</span>
                <span className="font-bold text-white">{confirmedBooking.vehicleMake} {confirmedBooking.vehicleModel} ({confirmedBooking.regNumber || 'N/A'})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-800/80">
                <span className="text-neutral-400">Service:</span>
                <span className="font-bold text-amber-400">{confirmedBooking.serviceType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-800/80">
                <span className="text-neutral-400">Location:</span>
                <span className="font-bold text-white">Roysambu Power Plant, Thika Road</span>
              </div>
              <div className="flex justify-between py-1 font-bold text-amber-400">
                <span>Est. Total:</span>
                <span>KSh {confirmedBooking.estimatedCostKsh.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={`https://wa.me/254703906608?text=Hello%20French%20Lion%20Garage%2C%20I%20have%20booked%20an%20appointment%20(Ref%3A%20${confirmedBooking.id})%20for%20my%20${confirmedBooking.vehicleMake}%20on%20${confirmedBooking.preferredDate}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Send Confirmation to WhatsApp
              </a>

              <button
                onClick={() => window.print()}
                className="px-4 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print Receipt
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
