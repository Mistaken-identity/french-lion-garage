export interface ServiceItem {
  id: string;
  title: string;
  category: 'Diagnostic' | 'Engine' | 'Brakes' | 'Routine' | 'Electrical' | 'European Spec' | 'Emergency';
  shortDesc: string;
  fullDesc: string;
  priceMinKsh: number;
  priceMaxKsh: number;
  duration: string;
  popular?: boolean;
  peugeotSpecial?: boolean;
  warranty: string;
  includes: string[];
  imageUrl: string;
}

export interface BookingData {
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
}

export interface DiagnosticResponse {
  summary: string;
  urgency: 'High' | 'Medium' | 'Low';
  safetyAdvice: string;
  possibleCauses: Array<{
    component: string;
    probability: string;
    explanation: string;
  }>;
  recommendedServices: Array<{
    title: string;
    estimatedKshMin: number;
    estimatedKshMax: number;
    timeRequired: string;
  }>;
  estimatedTotalRangeKsh: string;
  specialNotes: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  vehicle: string;
  comment: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
}
