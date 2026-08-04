import { ServiceItem } from '../types';

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "diag-obd",
    title: "Computerized OBD-II Diagnostics & Live Scan",
    category: "Diagnostic",
    shortDesc: "Comprehensive electronic fault code reading, live sensor telemetry & clear check-engine lights.",
    fullDesc: "Utilizing state-of-the-art Peugeot Planet, Lexia 3, Bosch, and universal OBD-II diagnostic scanners. We trace engine misfires, ABS errors, gearbox warnings, and electrical glitches with surgical precision.",
    priceMinKsh: 2500,
    priceMaxKsh: 4500,
    duration: "30 - 45 Mins",
    popular: true,
    peugeotSpecial: true,
    warranty: "30 Days Diagnostics Guarantee",
    includes: [
      "Full ECU fault code scan & printout",
      "Live sensor parameter analysis (fuel pressure, air mass, temp)",
      "Check engine light reset & cleared codes",
      "Master technician repair recommendation report"
    ],
    imageUrl: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "eng-service-minor",
    title: "Routine Engine Oil & Filter Change Service",
    category: "Routine",
    shortDesc: "Engine flushing, fresh synthetic engine oil replacement, oil filter & 21-point safety inspection.",
    fullDesc: "Essential routine maintenance for high performance and longevity in Nairobi driving conditions. Recommended every 5,000 km to 10,000 km.",
    priceMinKsh: 5500,
    priceMaxKsh: 8500,
    duration: "45 Mins - 1 Hour",
    popular: true,
    warranty: "6 Months / 5,000 KM",
    includes: [
      "Premium synthetic or semi-synthetic oil replacement (Total / Shell / Mobil)",
      "High-filtration OEM oil filter replacement",
      "Spark plug inspection & cleaning",
      "Coolant, brake fluid & washer fluid top-up",
      "21-point safety checklist (suspension, belts, battery)"
    ],
    imageUrl: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "eng-dpf-clean",
    title: "Peugeot & European DPF / EGR Valve De-Coking",
    category: "European Spec",
    shortDesc: "Specialist Diesel Particulate Filter (DPF) cleaning & EGR regeneration for Peugeot, Citroën & Renault.",
    fullDesc: "French diesel engines (HDi, BlueHDi, dCi) require specialized DPF fluid (Eolys) management and soot removal. We restore sluggish acceleration, eliminate black smoke, and clear anti-pollution fault warnings.",
    priceMinKsh: 12000,
    priceMaxKsh: 22000,
    duration: "2 - 3 Hours",
    peugeotSpecial: true,
    popular: true,
    warranty: "6 Months Performance Guarantee",
    includes: [
      "Chemical DPF core flush & pressure testing",
      "EGR valve removal & ultrasonic carbon cleaning",
      "Eolys fluid level check & additive counter reset",
      "Forced regeneration cycle test drive on Thika Road"
    ],
    imageUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "brk-pad-disc",
    title: "Brake Pad Replacement & Rotor Resurfacing",
    category: "Brakes",
    shortDesc: "Precision brake pad fitting, disc skim machining, brake bleeding & handbrake adjustment.",
    fullDesc: "Eliminate squeaking, shuddering, or long stopping distances. We install high-friction ceramic or metallic pads engineered for heavy Nairobi traffic and high-speed highway stops.",
    priceMinKsh: 4500,
    priceMaxKsh: 9500,
    duration: "1 - 1.5 Hours",
    popular: true,
    warranty: "1 Year / 15,000 KM",
    includes: [
      "Front or rear OEM brake pad replacement",
      "Rotor disc measurement & resurfacing / skim",
      "Brake caliper cleaning & slider pin greasing",
      "High boiling point Dot 4 brake fluid flush"
    ],
    imageUrl: "https://images.unsplash.com/photo-1600792823674-68f4d99f6655?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sus-shock-bush",
    title: "Suspension, Shock Absorber & Bushing Repair",
    category: "Brakes",
    shortDesc: "Complete suspension overhaul for bumpy Nairobi roads: shocks, tie rods, ball joints & control arms.",
    fullDesc: "Fix clunking sounds over speed bumps around Roysambu and Kasarani. Restore smooth, precise steering control and tire life.",
    priceMinKsh: 8500,
    priceMaxKsh: 28000,
    duration: "2 - 4 Hours",
    warranty: "1 Year Limited Warranty",
    includes: [
      "Gas-charged heavy-duty shock absorber replacement",
      "Polyurethane or HD rubber control arm bushings",
      "Stabilizer link & tie rod end replacement",
      "Post-repair 3D laser wheel alignment test"
    ],
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "eng-timing-belt",
    title: "Engine Timing Belt & Water Pump Replacement",
    category: "Engine",
    shortDesc: "Prevent disastrous engine destruction with timely timing belt, tensioner pulley & water pump renewal.",
    fullDesc: "Essential every 80,000 km to 100,000 km on Peugeot (THP, VTi, HDi), Toyota, Nissan & Subaru engines. A broken timing belt leads to bent valves and cylinder head damage.",
    priceMinKsh: 16500,
    priceMaxKsh: 38000,
    duration: "3 - 5 Hours",
    peugeotSpecial: true,
    warranty: "2 Years / 60,000 KM",
    includes: [
      "OEM timing belt / chain kit replacement",
      "Tensioner & idler pulley replacement",
      "Engine coolant flush & new water pump installation",
      "Precision camshaft / crankshaft timing lock check"
    ],
    imageUrl: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-ac-recharge",
    title: "Air Conditioning Gas Recharge & Leak Test",
    category: "Electrical",
    shortDesc: "R134a AC refrigerant vacuum evacuation, leak detection, compressor oil & ice-cold air restoration.",
    fullDesc: "Beat the Nairobi heat! We pressurize AC lines, fix condenser leaks, replace cabin air filters, and restore freezing air conditioning output.",
    priceMinKsh: 3500,
    priceMaxKsh: 7500,
    duration: "45 Mins",
    popular: true,
    warranty: "3 Months Cooling Guarantee",
    includes: [
      "Automated AC vacuum pressure test",
      "R134a environmental refrigerant refill",
      "PAG compressor lubricating oil replenishment",
      "UV dye leak inspection & evaporator sanitizer"
    ],
    imageUrl: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gear-auto-flush",
    title: "Automatic & AL4 / EAT6 Gearbox Fluid Flush",
    category: "European Spec",
    shortDesc: "Specialist automatic transmission servicing, solenoid pressure check & high-temp ATF replacement.",
    fullDesc: "Specialized care for French AL4, EAT6, EAT8 automatics and CVT transmission boxes. Prevents gear slippage, hard shifting, and transmission overheating.",
    priceMinKsh: 14000,
    priceMaxKsh: 26000,
    duration: "2 Hours",
    peugeotSpecial: true,
    warranty: "6 Months / 10,000 KM",
    includes: [
      "Full synthetic automatic transmission fluid replacement",
      "Internal gearbox filter & pan gasket replacement",
      "Transmission control unit (TCU) adaptation reset",
      "Torque converter lockup road test"
    ],
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "emg-towing-dispatch",
    title: "Emergency Roadside Recovery & Flatbed Towing",
    category: "Emergency",
    shortDesc: "Fast recovery along Thika Road, Roysambu, Kasarani, Muthaiga, Kiambu & Nairobi Environs.",
    fullDesc: "Stuck with a breakdown, dead battery, flat tire or accident? Call 0703 906608 for rapid breakdown assistance or flatbed towing directly to French Lion Garage.",
    priceMinKsh: 3000,
    priceMaxKsh: 8000,
    duration: "20 - 30 Mins Arrival",
    popular: true,
    warranty: "Immediate Dispatch Service",
    includes: [
      "24/7 Mobile dispatch team standby",
      "Hydraulic flatbed recovery vehicle for low-clearance cars",
      "Jump-start / battery replacement assistance",
      "On-site quick fix or tow to Roysambu workshop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80"
  }
];
