import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, Shield, Clock, HelpCircle } from 'lucide-react';

interface CostEstimatorProps {
  onBookEstimatedPackage: (serviceTitle: string, estimatedCost: number) => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onBookEstimatedPackage }) => {
  const [vehicleMake, setVehicleMake] = useState('Peugeot');
  const [mileageCategory, setMileageCategory] = useState('50000-100000');
  
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Computer OBD-II Diagnostics',
    'Routine Engine Oil & Filter Change'
  ]);

  const serviceOptions = [
    { id: 'Computer OBD-II Diagnostics', name: 'Computer OBD-II Diagnostics & Scan', costKsh: 3500, time: '30 mins' },
    { id: 'Routine Engine Oil & Filter Change', name: 'Synthetic Oil & Filter Service', costKsh: 6400, time: '45 mins' },
    { id: 'Front Brake Pads Replacement', name: 'Front Ceramic Brake Pads Replacement', costKsh: 5500, time: '1.2 hour' },
    { id: 'Peugeot DPF / EGR Carbon Clean', name: 'Peugeot DPF / EGR Valve De-coking', costKsh: 16500, time: '2.5 hours' },
    { id: 'AC Gas Recharge & Leak Test', name: 'AC Refrigerant Refill & Leak Test', costKsh: 4700, time: '45 mins' },
    { id: 'Suspension Bushing & Shocks Repair', name: 'Suspension & Shock Absorbers Repair', costKsh: 14500, time: '3 hours' },
    { id: 'Automatic Gearbox ATF Flush', name: 'Automatic Transmission ATF Flush', costKsh: 18000, time: '2 hours' },
    { id: 'Timing Belt & Water Pump Kit', name: 'Engine Timing Belt & Water Pump Kit', costKsh: 25000, time: '4 hours' }
  ];

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Calculate totals
  const totalCost = selectedServices.reduce((sum, id) => {
    const item = serviceOptions.find(o => o.id === id);
    return sum + (item ? item.costKsh : 0);
  }, 0);

  const totalMinKsh = Math.round(totalCost * 0.9);
  const totalMaxKsh = Math.round(totalCost * 1.1);

  const packageTitle = selectedServices.length > 0 
    ? `${vehicleMake} Custom Maintenance Package (${selectedServices.length} Items)`
    : `${vehicleMake} Custom Servicing`;

  return (
    <section id="estimator" className="py-16 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Transparent Pricing Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Instant Auto Service Cost Estimator
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            Calculate estimated maintenance and repair costs in Kenyan Shillings (KSh) before visiting French Lion Garage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 clay-card p-6 space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Select Vehicle Brand
                </label>
                <select
                  value={vehicleMake}
                  onChange={(e) => setVehicleMake(e.target.value)}
                  className="clay-input w-full px-3.5 py-2.5 text-xs font-medium"
                >
                  <option value="Peugeot">Peugeot (French Spec Specialist)</option>
                  <option value="Citroën">Citroën / Renault</option>
                  <option value="Toyota">Toyota / Lexus</option>
                  <option value="Nissan">Nissan / Infiniti</option>
                  <option value="Subaru">Subaru</option>
                  <option value="Volkswagen">Volkswagen / Audi</option>
                  <option value="Mercedes">Mercedes-Benz / BMW</option>
                  <option value="Other">Other Car Make</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Odometer Mileage
                </label>
                <select
                  value={mileageCategory}
                  onChange={(e) => setMileageCategory(e.target.value)}
                  className="clay-input w-full px-3.5 py-2.5 text-xs font-medium"
                >
                  <option value="0-50000">0 - 50,000 KM (Low Mileage)</option>
                  <option value="50000-100000">50,000 - 100,000 KM (Mid Mileage)</option>
                  <option value="100000+">100,000+ KM (High Mileage / Major Maintenance)</option>
                </select>
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider">
                Select Required Services:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceOptions.map((opt) => {
                  const isChecked = selectedServices.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      onClick={() => toggleService(opt.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                        isChecked
                          ? 'bg-amber-500/10 border-amber-500/60 text-white shadow-md'
                          : 'bg-neutral-900/60 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <p className={`text-xs font-bold ${isChecked ? 'text-amber-400' : 'text-neutral-200'}`}>
                          {opt.name}
                        </p>
                        <p className="text-[11px] text-neutral-400 font-mono">
                          ~ KSh {opt.costKsh.toLocaleString()} • {opt.time}
                        </p>
                      </div>

                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                        isChecked
                          ? 'bg-amber-500 border-amber-400 text-neutral-950'
                          : 'border-neutral-700 bg-neutral-950'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Estimate Breakdown Card */}
          <div className="lg:col-span-5 clay-card p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">Estimate Summary</span>
              <span className="text-xs text-neutral-400 font-medium">{selectedServices.length} Item(s) Selected</span>
            </div>

            {/* Selected Items List */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {selectedServices.length === 0 ? (
                <p className="text-xs text-neutral-500 py-4 text-center italic">No services selected. Click boxes on the left to add items.</p>
              ) : (
                selectedServices.map(id => {
                  const item = serviceOptions.find(o => o.id === id);
                  if (!item) return null;
                  return (
                    <div key={id} className="flex justify-between items-center text-xs py-1.5 border-b border-neutral-900">
                      <span className="text-neutral-300 font-medium truncate pr-2">{item.name}</span>
                      <span className="text-amber-400 font-mono font-bold shrink-0">KSh {item.costKsh.toLocaleString()}</span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Total Range */}
            <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Estimated Total Cost Range:</span>
                <span className="text-xs text-emerald-400 font-bold">Includes Labor & Parts</span>
              </div>
              <p className="text-3xl font-black text-amber-400">
                KSh {totalMinKsh.toLocaleString()} – {totalMaxKsh.toLocaleString()}
              </p>
              <p className="text-[10px] text-neutral-400 leading-tight">
                * Final price determined after physical vehicle inspection at French Lion Garage, Roysambu Power Plant.
              </p>
            </div>

            <button
              onClick={() => onBookEstimatedPackage(packageTitle, totalCost)}
              disabled={selectedServices.length === 0}
              className="clay-btn-primary w-full py-3.5 text-xs flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Book Estimated Package Now
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-[11px] text-neutral-400 pt-2 border-t border-neutral-800">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Includes French Lion Warranty & Free 21-Point Safety Check</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
