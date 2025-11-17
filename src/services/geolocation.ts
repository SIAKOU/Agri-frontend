import axios from 'axios';
import { api } from './api';

// Define TypeScript interfaces
export interface Location {
  latitude: number;
  longitude: number;
  display_name: string;
  address: Record<string, any>;
}

export interface GeocodeResponse {
  locations: Location[];
}

export interface ReverseGeocodeResponse extends Location {}

// Geocode an address to get coordinates
export const geocodeAddress = async (address: string): Promise<GeocodeResponse> => {
  try {
    const response = await api.post<GeocodeResponse>('/geolocation/geocode', { address });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || 'Failed to geocode address');
    }
    throw new Error('An unexpected error occurred');
  }
};

// Reverse geocode coordinates to get address information
export const reverseGeocode = async (latitude: number, longitude: number): Promise<ReverseGeocodeResponse> => {
  try {
    const response = await api.post<ReverseGeocodeResponse>('/geolocation/reverse-geocode', { 
      latitude, 
      longitude 
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || 'Failed to reverse geocode coordinates');
    }
    throw new Error('An unexpected error occurred');
  }
};

// Calculate distance between two points (simplified implementation)
export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in kilometers
  return d;
};

// Get sample nearby places (for demonstration)
export const getNearbyPlaces = async (latitude: number, longitude: number) => {
  // This is a mock implementation - in a real app, this would call an API
  return [
    {
      name: "Sample Agricultural Center",
      latitude: latitude + 0.005,
      longitude: longitude + 0.005,
      distance_km: 0.5,
      type: "agricultural"
    },
    {
      name: "Local Weather Station",
      latitude: latitude - 0.003,
      longitude: longitude + 0.007,
      distance_km: 0.8,
      type: "weather"
    }
  ];
};