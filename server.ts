import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment variables.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// In-memory data store for bookings, emergency requests, and reviews
interface Booking {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  regNumber: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  pickupRequired: boolean;
  estimatedCostKsh: number;
  status: "Confirmed" | "In Progress" | "Completed" | "Pending";
  createdAt: string;
}

interface EmergencyRequest {
  id: string;
  name: string;
  phone: string;
  locationLandmark: string;
  coordinates?: { lat: number; lng: number };
  vehicleDetails: string;
  issueDescription: string;
  status: "Dispatched" | "In Contact" | "Resolved";
  timestamp: string;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  vehicle: string;
  comment: string;
  verified: boolean;
}

const bookingsStore: Booking[] = [
  {
    id: "FLG-8492",
    customerName: "James Mwangi",
    phone: "0722123456",
    vehicleMake: "Peugeot",
    vehicleModel: "308",
    vehicleYear: "2018",
    regNumber: "KDD 482B",
    serviceType: "Full Engine Diagnostic & Major Service",
    preferredDate: "2026-08-05",
    preferredTime: "09:00 AM",
    pickupRequired: false,
    estimatedCostKsh: 14500,
    status: "Confirmed",
    createdAt: new Date().toISOString()
  }
];

const emergencyStore: EmergencyRequest[] = [];

const reviewsStore: Review[] = [
  {
    id: "rev-1",
    author: "David Kamau",
    rating: 5,
    date: "2 weeks ago",
    vehicle: "Peugeot 508 2.0 HDi",
    comment: "French Lion Garage is the best Peugeot specialist along Thika Road! My DPF filter error was diagnosed quickly and fixed at half the price quoted by dealers in Industrial Area. Highly recommended!",
    verified: true
  },
  {
    id: "rev-2",
    author: "Sarah Wanjiku",
    rating: 5,
    date: "1 month ago",
    vehicle: "Toyota Rav4",
    comment: "Brought my Rav4 for brake pad replacement and suspension checkup near Roysambu Power Station. Very honest mechanics, quick turnaround, and excellent customer service. 0703 906608 is saved on my speed dial!",
    verified: true
  },
  {
    id: "rev-3",
    author: "Kevin Otieno",
    rating: 5,
    date: "2 months ago",
    vehicle: "Citroën C4 Grand Picasso",
    comment: "Finding mechanics who truly understand French electrical systems in Nairobi used to be a nightmare until I found French Lion Garage. Expert diagnostic gear and friendly team.",
    verified: true
  },
  {
    id: "rev-4",
    author: "Grace Njuguna",
    rating: 4,
    date: "3 months ago",
    vehicle: "Nissan X-Trail",
    comment: "Great routine oil servicing and wheel alignment. The garage is right next to the Kenya Power Roysambu plant so easy to locate off Thika Superhighway.",
    verified: true
  },
  {
    id: "rev-5",
    author: "Brian Kiprop",
    rating: 5,
    date: "3 months ago",
    vehicle: "Renault Duster",
    comment: "Got stuck with an overheating engine at Kasarani bypass. Called their emergency line 0703 906608, they sent a mechanic within 25 mins and towed me safely to their Roysambu workshop. Saved my day!",
    verified: true
  }
];

// --- API ROUTES ---

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    garage: "French Lion Garage",
    location: "Thika Road Kenya Power Roysambu Power Plant, Nairobi",
    phone: "0703 906608",
    rating: 4.6,
    reviewsCount: 29 + (reviewsStore.length - 5)
  });
});

// AI Car Diagnostic Route using Gemini
app.post("/api/diagnose", async (req, res) => {
  try {
    const { symptoms, vehicleMake, vehicleModel, vehicleYear, noiseType, warningLights } = req.body;

    if (!symptoms && !warningLights && !noiseType) {
      return res.status(400).json({ error: "Please provide vehicle symptoms or warning indicators." });
    }

    const ai = getGeminiClient();

    let diagnosisResult;

    if (ai) {
      const prompt = `You are the lead Master Automotive Technician at French Lion Garage in Nairobi, Kenya (specializing in Peugeot, Citroën, Renault, European, Asian & American vehicles).

Analyze the following car symptoms and provide a detailed diagnostic report in JSON format:
- Vehicle: ${vehicleMake || "General"} ${vehicleModel || ""} (${vehicleYear || "N/A"})
- Symptoms described: "${symptoms || "N/A"}"
- Warning Lights on Dashboard: "${warningLights || "None"}"
- Unusual Noises: "${noiseType || "None"}"

Return ONLY a valid JSON object matching this structure:
{
  "summary": "Short 1-2 sentence overview of the diagnosis.",
  "urgency": "High" | "Medium" | "Low",
  "safetyAdvice": "Crucial driver safety instruction (e.g., whether it is safe to drive to Roysambu workshop or requires towing).",
  "possibleCauses": [
    { "component": "Name of part", "probability": "High | Medium | Low", "explanation": "Brief mechanical explanation" }
  ],
  "recommendedServices": [
    { "title": "Service name at French Lion Garage", "estimatedKshMin": 3000, "estimatedKshMax": 8000, "timeRequired": "1 - 2 hours" }
  ],
  "estimatedTotalRangeKsh": "e.g., KSh 8,500 - KSh 14,000",
  "specialNotes": "Advice specific to Nairobi driving conditions (Thika road traffic, dust, fuel quality) or Peugeot/European vehicle specs if applicable."
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      if (response.text) {
        try {
          diagnosisResult = JSON.parse(response.text.trim());
        } catch (e) {
          console.error("Error parsing Gemini JSON response", e);
        }
      }
    }

    // Fallback rule-based smart response if Gemini is not configured or fails
    if (!diagnosisResult) {
      const searchStr = `${symptoms} ${warningLights} ${noiseType}`.toLowerCase();
      let urgency: "High" | "Medium" | "Low" = "Medium";
      let safetyAdvice = "We recommend bringing your vehicle to French Lion Garage along Thika Road near Roysambu Power Plant for a full OBD scanner check.";
      let estMin = 3500;
      let estMax = 12000;

      if (searchStr.includes("brake") || searchStr.includes("squeal") || searchStr.includes("grinding")) {
        urgency = "High";
        safetyAdvice = "Brake component wear detected. Drive slowly and inspect immediately. Avoid heavy braking along Thika Superhighway.";
        estMin = 4500;
        estMax = 9500;
      } else if (searchStr.includes("smoke") || searchStr.includes("overheat") || searchStr.includes("coolant")) {
        urgency = "High";
        safetyAdvice = "DO NOT drive if engine temperature is in the red zone. Turn off engine and request our Roysambu emergency towing dispatch at 0703 906608.";
        estMin = 6000;
        estMax = 22000;
      } else if (searchStr.includes("check engine") || searchStr.includes("obd") || searchStr.includes("light")) {
        urgency = "Medium";
        safetyAdvice = "Vehicle is in default/limp mode or sensor fault detected. Safe to drive at steady speed to our workshop near Roysambu Power Plant.";
        estMin = 2500;
        estMax = 8500;
      }

      diagnosisResult = {
        summary: `Preliminary diagnostic analysis for ${vehicleMake || "Car"} ${vehicleModel || ""}: Symptoms suggest potential system or component servicing required.`,
        urgency,
        safetyAdvice,
        possibleCauses: [
          { component: "System Sensor / Actuator Fault", probability: "High", explanation: "Electronic control unit detected out-of-range sensor readings or wear." },
          { component: "Wear & Tear Mechanical Component", probability: "Medium", explanation: "Consumables like belts, pads, or filters require inspection." }
        ],
        recommendedServices: [
          { title: "Computer OBD-II Scan & Live Data Diagnostics", estimatedKshMin: 2500, estimatedKshMax: 3500, timeRequired: "30 - 45 mins" },
          { title: "Comprehensive Mechanical Inspection", estimatedKshMin: estMin, estimatedKshMax: estMax, timeRequired: "1 - 3 hours" }
        ],
        estimatedTotalRangeKsh: `KSh ${estMin.toLocaleString()} - KSh ${estMax.toLocaleString()}`,
        specialNotes: "French Lion Garage uses specialized Peugeot, Citroën, Renault & universal OBD-II diagnostic tools."
      };
    }

    res.json(diagnosisResult);
  } catch (error: any) {
    console.error("Diagnostic endpoint error:", error);
    res.status(500).json({ error: "Failed to process car diagnostic request. Please try again or call 0703 906608." });
  }
});

// Bookings API
app.get("/api/bookings", (req, res) => {
  const { phone } = req.query;
  if (phone) {
    const userBookings = bookingsStore.filter(b => b.phone.includes(phone as string));
    return res.json(userBookings);
  }
  res.json(bookingsStore);
});

app.post("/api/bookings", (req, res) => {
  const { customerName, phone, email, vehicleMake, vehicleModel, vehicleYear, regNumber, serviceType, preferredDate, preferredTime, notes, pickupRequired, estimatedCostKsh } = req.body;

  if (!customerName || !phone || !vehicleMake || !serviceType || !preferredDate) {
    return res.status(400).json({ error: "Please complete all required fields." });
  }

  const newBooking: Booking = {
    id: `FLG-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName,
    phone,
    email,
    vehicleMake,
    vehicleModel: vehicleModel || "General",
    vehicleYear: vehicleYear || new Date().getFullYear().toString(),
    regNumber: regNumber || "N/A",
    serviceType,
    preferredDate,
    preferredTime: preferredTime || "09:00 AM",
    notes,
    pickupRequired: Boolean(pickupRequired),
    estimatedCostKsh: estimatedCostKsh || 5000,
    status: "Confirmed",
    createdAt: new Date().toISOString()
  };

  bookingsStore.unshift(newBooking);
  res.status(201).json({ success: true, booking: newBooking });
});

// Emergency Breakdown Assistance Dispatch
app.post("/api/emergency", (req, res) => {
  const { name, phone, locationLandmark, vehicleDetails, issueDescription, coordinates } = req.body;

  if (!phone || !locationLandmark) {
    return res.status(400).json({ error: "Please provide your phone number and location landmark." });
  }

  const dispatch: EmergencyRequest = {
    id: `EMG-${Math.floor(100 + Math.random() * 900)}`,
    name: name || "Driver in Distress",
    phone,
    locationLandmark,
    coordinates,
    vehicleDetails: vehicleDetails || "Car",
    issueDescription: issueDescription || "Roadside assistance requested along Thika Road / Roysambu area",
    status: "Dispatched",
    timestamp: new Date().toISOString()
  };

  emergencyStore.unshift(dispatch);

  res.status(201).json({
    success: true,
    dispatch,
    message: "Dispatch unit alert generated! A French Lion Garage mobile team is on call. Hotline: 0703 906608."
  });
});

// Reviews API
app.get("/api/reviews", (req, res) => {
  res.json({
    rating: 4.6,
    totalReviews: 29 + (reviewsStore.length - 5),
    reviews: reviewsStore
  });
});

app.post("/api/reviews", (req, res) => {
  const { author, rating, vehicle, comment } = req.body;

  if (!author || !rating || !comment) {
    return res.status(400).json({ error: "Author name, star rating, and review comment are required." });
  }

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    author,
    rating: Number(rating),
    date: "Just now",
    vehicle: vehicle || "Satisfied Client",
    comment,
    verified: true
  };

  reviewsStore.unshift(newReview);
  res.status(201).json({ success: true, review: newReview });
});

// Vite or Static file serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`French Lion Garage Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
