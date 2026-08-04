import React, { useState } from 'react';
import { Sparkles, AlertTriangle, ShieldAlert, CheckCircle2, ArrowRight, RefreshCw, Car, Stethoscope } from 'lucide-react';
import { DiagnosticResponse } from '../types';

interface AiDiagnosticProps {
  onBookService: (serviceTitle: string, estimatedCost: number) => void;
}

export const AiDiagnostic: React.FC<AiDiagnosticProps> = ({ onBookService }) => {
  const [vehicleMake, setVehicleMake] = useState('Peugeot');
  const [vehicleModel, setVehicleModel] = useState('308');
  const [vehicleYear, setVehicleYear] = useState('2018');
  const [symptoms, setSymptoms] = useState('');
  const [noiseType, setNoiseType] = useState('');
  const [warningLights, setWarningLights] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const symptomPresets = [
    { label: "🦁 Peugeot Anti-Pollution Fault", text: "Anti-pollution faulty warning light on dashboard with loss of power in Peugeot" },
    { label: "⚠️ Check Engine Light & Misfire", text: "Check Engine Light is blinking with jerky acceleration and rough idling" },
    { label: "🛑 Squeaking Brakes", text: "High pitched squeaking sound when applying brakes on Thika Road" },
    { label: "🌡️ Engine Overheating", text: "Engine temperature gauge going into red zone with steam under hood" },
    { label: "💨 Black Smoke from Exhaust", text: "Thick black smoke emitting from exhaust when revving or accelerating" },
    { label: "⚙️ Automatic Gear Slip", text: "Hard gear shifts or delay in automatic transmission engagement" }
  ];

  const handleDiagnose = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!symptoms && !warningLights && !noiseType) {
      setError("Please describe the symptom or select a symptom preset.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleMake,
          vehicleModel,
          vehicleYear,
          symptoms,
          noiseType,
          warningLights
        })
      });

      if (!response.ok) {
        throw new Error("Diagnostic request failed.");
      }

      const data: DiagnosticResponse = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Could not reach AI mechanic server. Please try again or call French Lion Garage directly at 0703 906608.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-diagnostics" className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            AI Automotive Diagnostician
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Describe Your Car Issue for Instant AI Diagnosis
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            Powered by French Lion Garage master technician intelligence. Trained on Peugeot, European, and all major auto issues in Nairobi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Form Column */}
          <div className="lg:col-span-6 clay-card p-6 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 pb-3 border-b border-neutral-800">
              <Car className="w-4 h-4" />
              1. Vehicle Details & Symptoms
            </div>

            <form onSubmit={handleDiagnose} className="space-y-4 text-xs">
              
              {/* Vehicle Specs */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Make</label>
                  <select
                    value={vehicleMake}
                    onChange={(e) => setVehicleMake(e.target.value)}
                    className="clay-input w-full px-3 py-2 text-xs"
                  >
                    <option value="Peugeot">Peugeot</option>
                    <option value="Citroën">Citroën</option>
                    <option value="Renault">Renault</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Nissan">Nissan</option>
                    <option value="Subaru">Subaru</option>
                    <option value="Volkswagen">Volkswagen</option>
                    <option value="BMW">BMW</option>
                    <option value="Mercedes">Mercedes</option>
                    <option value="Other">Other Make</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Model</label>
                  <input
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g. 308, Rav4"
                    className="clay-input w-full px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Year</label>
                  <input
                    type="text"
                    value={vehicleYear}
                    onChange={(e) => setVehicleYear(e.target.value)}
                    placeholder="e.g. 2018"
                    className="clay-input w-full px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Symptom Presets */}
              <div className="space-y-2 pt-2">
                <label className="block text-neutral-400 font-medium">Quick Common Symptoms:</label>
                <div className="flex flex-wrap gap-2">
                  {symptomPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSymptoms(preset.text)}
                      className="clay-btn-secondary px-2.5 py-1 text-[11px] font-normal !rounded-xl"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Detailed Symptom Textarea */}
              <div className="space-y-1">
                <label className="block text-neutral-400 font-medium">Describe What is Happening:</label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={3}
                  placeholder="e.g., Car loses power going up Roysambu hill, check engine light stays on, or squeaking when turning steering wheel..."
                  className="clay-input w-full p-3 text-xs placeholder-neutral-600"
                />
              </div>

              {/* Additional Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Warning Lights On</label>
                  <input
                    type="text"
                    value={warningLights}
                    onChange={(e) => setWarningLights(e.target.value)}
                    placeholder="e.g. Check Engine, ABS, DPF"
                    className="clay-input w-full px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-medium mb-1">Unusual Sounds</label>
                  <input
                    type="text"
                    value={noiseType}
                    onChange={(e) => setNoiseType(e.target.value)}
                    placeholder="e.g. Knocking, Squeal, Hissing"
                    className="clay-input w-full px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="clay-btn-primary w-full py-3.5 text-xs flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Analyzing Engine Telemetry with AI...
                  </>
                ) : (
                  <>
                    <Stethoscope className="w-4 h-4" />
                    Run AI Vehicle Diagnostic Analysis
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6">
            {!result && !loading && (
              <div className="bg-neutral-900/60 border border-neutral-800/80 border-dashed rounded-2xl p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-white">No AI Diagnosis Run Yet</h3>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                  Select your vehicle details on the left, describe your symptoms or click a preset to generate a master mechanic diagnostic report in seconds.
                </p>
              </div>
            )}

            {loading && (
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center space-y-4 animate-pulse">
                <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <h3 className="text-base font-bold text-amber-400">Master Tech AI Scanning Engine...</h3>
                <p className="text-xs text-neutral-400">
                  Cross-referencing {vehicleMake} fault codes and mechanical telemetry specs for Nairobi conditions.
                </p>
              </div>
            )}

            {result && !loading && (
              <div className="clay-card p-6 space-y-5 shadow-2xl animate-in fade-in duration-300">
                
                {/* Header & Urgency Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">AI Diagnostic Report</span>
                    <h3 className="text-lg font-black text-white">{vehicleMake} {vehicleModel} ({vehicleYear})</h3>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase flex items-center gap-1.5 ${
                    result.urgency === 'High'
                      ? 'bg-rose-950 text-rose-400 border border-rose-800'
                      : result.urgency === 'Medium'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Urgency: {result.urgency}
                  </span>
                </div>

                {/* Summary */}
                <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800/80 text-xs text-neutral-200 leading-relaxed">
                  {result.summary}
                </div>

                {/* Safety Driver Advice */}
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60 text-xs text-amber-200 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-300">Road Safety Advice:</p>
                    <p className="text-amber-200/90 text-[11px] leading-relaxed mt-0.5">{result.safetyAdvice}</p>
                  </div>
                </div>

                {/* Possible Causes */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-neutral-400 tracking-wider">Probable Root Causes:</h4>
                  <div className="space-y-2">
                    {result.possibleCauses.map((cause, i) => (
                      <div key={i} className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs flex items-start justify-between gap-3">
                        <div>
                          <p className="font-bold text-white">{cause.component}</p>
                          <p className="text-neutral-400 text-[11px] mt-0.5">{cause.explanation}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-amber-400 font-mono text-[10px] font-bold">
                          {cause.probability}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Repair Services */}
                <div className="space-y-2 pt-2 border-t border-neutral-800">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold uppercase text-neutral-400 tracking-wider">Recommended Service at French Lion:</span>
                    <span className="font-black text-amber-400">Est: {result.estimatedTotalRangeKsh}</span>
                  </div>

                  <div className="space-y-2">
                    {result.recommendedServices.map((srv, i) => (
                      <div key={i} className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-2">
                        <div>
                          <p className="font-bold text-white text-xs">{srv.title}</p>
                          <p className="text-neutral-400 text-[11px]">Duration: {srv.timeRequired}</p>
                        </div>
                        <button
                          onClick={() => onBookService(srv.title, Math.round((srv.estimatedKshMin + srv.estimatedKshMax) / 2))}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs flex items-center gap-1 shadow-md transition-all"
                        >
                          Book Service
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Garage Notes */}
                {result.specialNotes && (
                  <p className="text-[11px] text-neutral-400 italic bg-neutral-950/60 p-3 rounded-xl border border-neutral-800/60">
                    💡 <span className="font-semibold text-neutral-300">French Lion Tech Note:</span> {result.specialNotes}
                  </p>
                )}

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
