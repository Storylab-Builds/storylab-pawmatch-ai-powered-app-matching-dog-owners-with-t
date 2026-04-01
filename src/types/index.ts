// PawMatch - Core TypeScript Types

export interface Dog {
  id: string;
  name: string;
  breed: string;
  age: number;
  weight: number;
  photo?: string;
  temperament: Temperament;
  preferences: OwnerPreferences;
}

export interface Temperament {
  energyLevel: 'low' | 'medium' | 'high';
  sociability: 'shy' | 'selective' | 'friendly' | 'very-friendly';
  anxietyLevel: 'none' | 'mild' | 'moderate' | 'severe';
  specialNeeds: string[];
}

export interface OwnerPreferences {
  homeType: 'apartment' | 'house' | 'farm';
  yardRequired: boolean;
  otherPetsOk: boolean;
}

export interface SitterLocation {
  lat: number;
  lng: number;
  neighborhood: string;
  city: string;
}

export interface Sitter {
  id: string;
  name: string;
  photo?: string;
  bio: string;
  location: SitterLocation;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  breedExperience: string[];
  temperamentExperience: string[];
  matchScore?: number;
  availability: string[];
  responseRate: number;
  repeatBookingRate: number;
  yearsExperience: number;
  homeType: 'apartment' | 'house' | 'farm';
  hasYard: boolean;
  otherPets: string[];
}

export interface Booking {
  id: string;
  sitterId: string;
  sitterName: string;
  dogId: string;
  dogName: string;
  startDate: string;
  endDate: string;
  serviceType: 'drop-in' | 'overnight' | 'daycare';
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  totalPrice: number;
  specialInstructions?: string;
}

export interface Review {
  id: string;
  sitterId: string;
  ownerName: string;
  dogBreed: string;
  rating: number;
  text: string;
  date: string;
}

export interface SearchFilters {
  breed?: string;
  maxDistance?: number;
  minRating?: number;
  priceRange?: [number, number];
  availability?: string;
  sortBy: 'match' | 'distance' | 'rating' | 'price';
}

export interface MatchBreakdown {
  breedScore: number;
  temperamentScore: number;
  locationScore: number;
  homeScore: number;
  total: number;
}

export type HomeType = 'apartment' | 'house' | 'farm';
export type ServiceType = 'drop-in' | 'overnight' | 'daycare';
export type BookingStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';
export type EnergyLevel = 'low' | 'medium' | 'high';
export type Sociability = 'shy' | 'selective' | 'friendly' | 'very-friendly';
export type AnxietyLevel = 'none' | 'mild' | 'moderate' | 'severe';
export type SortOption = 'match' | 'distance' | 'rating' | 'price';
