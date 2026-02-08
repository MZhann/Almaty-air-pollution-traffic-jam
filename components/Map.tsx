"use client";

import { useCallback, useEffect, useState } from "react";
import { MapContainer, TileLayer, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { AirQualityPoint } from "@/types/air-quality";

const ALMATY_CENTER: [number, number] = [43.238949, 76.889709];
const DEFAULT_ZOOM = 11;
const POLLUTION_RADIUS_M = 1200;

function getColorForPM25(value: number): string {
  if (value <= 12) return "#22c55e";
  if (value <= 35) return "#eab308";
  if (value <= 55) return "#f97316";
  if (value <= 150) return "#ef4444";
  return "#7c2d12";
}

export interface MapProps {
  showTraffic: boolean;
  showAirPollution: boolean;
  onAirQualityStatus?: (status: {
    loading: boolean;
    error: string | null;
    pointCount: number;
    maxPm25: number;
  }) => void;
}

export function Map({ showTraffic, showAirPollution, onAirQualityStatus }: MapProps) {
  const [airQualityData, setAirQualityData] = useState<AirQualityPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAirQuality = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/air-quality");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setError((err as { error?: string })?.error ?? "Failed to load air quality");
        setAirQualityData([]);
        return;
      }
      const data: AirQualityPoint[] = await res.json();
      setAirQualityData(data);
    } catch {
      setError("Air quality service unavailable");
      setAirQualityData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (showAirPollution) {
      fetchAirQuality();
    } else {
      setAirQualityData([]);
      setError(null);
    }
  }, [showAirPollution, fetchAirQuality]);

  useEffect(() => {
    const maxPm25 = airQualityData.length
      ? Math.max(...airQualityData.map((p) => p.value))
      : 0;
    onAirQualityStatus?.({
      loading,
      error,
      pointCount: airQualityData.length,
      maxPm25,
    });
  }, [onAirQualityStatus, loading, error, airQualityData]);

  const tomtomKey = process.env.NEXT_PUBLIC_TOMTOM_API_KEY ?? "";

  return (
    <MapContainer
      center={ALMATY_CENTER}
      zoom={DEFAULT_ZOOM}
      className="h-full w-full"
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {showTraffic && tomtomKey && (
        <TileLayer
          url={`https://api.tomtom.com/maps/orbis/traffic/tile/flow/{z}/{x}/{y}.png?key=${encodeURIComponent(tomtomKey)}&apiVersion=1&style=light&tileSize=256`}
          attribution='&copy; <a href="https://www.tomtom.com/">TomTom</a>'
          opacity={0.75}
        />
      )}
      {showAirPollution &&
        airQualityData.map((point, i) => (
          <Circle
            key={`${point.lat}-${point.lng}-${i}`}
            center={[point.lat, point.lng]}
            radius={POLLUTION_RADIUS_M}
            pathOptions={{
              fillColor: getColorForPM25(point.value),
              fillOpacity: 0.4,
              color: getColorForPM25(point.value),
              weight: 2,
              opacity: 0.8,
            }}
          />
        ))}
    </MapContainer>
  );
}
