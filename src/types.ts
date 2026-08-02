export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
  popular?: boolean;
}

export type TrainClass = 'EC' | '1A' | '2A' | '3A' | '3E' | 'CC' | 'SL' | '2S';
export type Quota = 'GN' | 'TQ' | 'PT' | 'LD' | 'SS' | 'HP';

export interface ClassAvailability {
  code: TrainClass;
  name: string;
  status: string; // e.g., 'AVAILABLE-028', 'RAC-12', 'WL-42', 'NOT AVAILABLE'
  statusType: 'AVAILABLE' | 'RAC' | 'WL' | 'FULL';
  price: number;
  tatkalPrice?: number;
  lastUpdated: string;
}

export interface Train {
  id: string;
  number: string;
  name: string;
  type: 'Vande Bharat' | 'Rajdhani' | 'Shatabdi' | 'Duronto' | 'Amrit Bharat' | 'Superfast Express';
  fromStation: string;
  fromCode: string;
  departureTime: string; // e.g. "06:00"
  toStation: string;
  toCode: string;
  arrivalTime: string; // e.g. "14:20"
  duration: string; // e.g. "8h 20m"
  stopsCount: number;
  runsOn: boolean[]; // [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  classes: ClassAvailability[];
  rating: number;
  foodIncluded?: boolean;
  punctualityScore: number; // e.g. 96%
}

export interface SearchParams {
  fromStation: Station;
  toStation: Station;
  date: string;
  trainClass: TrainClass | 'ALL';
  quota: Quota;
  flexibleDate: boolean;
  availableOnly: boolean;
  passConcession: boolean;
}

export interface Passenger {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Transgender';
  berthPreference: 'No Preference' | 'Lower' | 'Middle' | 'Upper' | 'Side Lower' | 'Side Upper' | 'Window';
  foodPreference: 'No Food' | 'Veg' | 'Non-Veg';
  seniorCitizenConcession: boolean;
}

export interface BookingDetails {
  pnr: string;
  train: Train;
  selectedClass: TrainClass;
  journeyDate: string;
  passengers: Passenger[];
  totalFare: number;
  bookingStatus: string; // 'CONFIRMED'
  coach: string;
  berths: string[];
  bookingTime: string;
  paymentMethod: string;
  optInsurance: boolean;
}

export interface PNRRecord {
  pnr: string;
  trainNumber: string;
  trainName: string;
  dateOfJourney: string;
  fromCode: string;
  toCode: string;
  chartStatus: 'Chart Prepared' | 'Chart Not Prepared';
  passengers: {
    number: number;
    bookingStatus: string;
    currentStatus: string;
    coach: string;
    berth: number;
    berthType: string;
  }[];
  confirmationProbability?: number; // e.g. 98%
}

export interface ECateringItem {
  id: string;
  restaurant: string;
  logo: string;
  rating: number;
  deliveryTime: string;
  itemName: string;
  category: 'Veg' | 'Non-Veg' | 'Jain';
  price: number;
  stationCode: string;
  stationName: string;
  image: string;
}

export interface RouteCardData {
  id: string;
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  startingPrice: number;
  duration: string;
  trainCount: number;
  image: string;
  badge?: string;
}

export interface UXComparisonPoint {
  category: string;
  before: string;
  after: string;
  impactMetric: string;
}
