/**
 * Normalized air quality data point for a station/location.
 */
export interface AirQualityPoint {
  lat: number;
  lng: number;
  value: number; // e.g. PM2.5 in µg/m³
  unit: string;
  date: string; // ISO date string
}

export type AirQualityResponse = AirQualityPoint[];
