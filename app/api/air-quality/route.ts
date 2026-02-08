import { NextResponse } from "next/server";
import type { AirQualityPoint } from "@/types/air-quality";

/**
 * Grid of monitoring points around Almaty for air quality visualization.
 * Open-Meteo CAMS global covers Central Asia (~40km resolution).
 */
const ALMATY_GRID: { lat: number; lng: number }[] = [
  { lat: 43.238949, lng: 76.889709 }, // Center
  { lat: 43.2521, lng: 76.9125 }, // North-east
  { lat: 43.2212, lng: 76.8512 }, // South-west
  { lat: 43.2654, lng: 76.9456 }, // North
  { lat: 43.21, lng: 76.92 }, // South
  { lat: 43.26, lng: 76.85 }, // North-west
  { lat: 43.22, lng: 76.96 }, // South-east
];

const OPEN_METEO_BASE = "https://air-quality-api.open-meteo.com/v1/air-quality";

/** Open-Meteo single-location response */
interface OpenMeteoCurrent {
  pm2_5: number | null;
  pm10: number | null;
  time: string;
}

interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  current?: OpenMeteoCurrent;
}

function toAirQualityPoint(
  lat: number,
  lng: number,
  pm25: number | null,
  time: string
): AirQualityPoint {
  const value = pm25 != null && pm25 >= 0 ? Math.round(pm25 * 10) / 10 : 0;
  return {
    lat,
    lng,
    value,
    unit: "µg/m³",
    date: time || new Date().toISOString(),
  };
}

/**
 * GET /api/air-quality
 * Fetches real air quality data from Open-Meteo (CAMS global, free, no API key).
 * Returns PM2.5 for grid points around Almaty.
 */
export async function GET() {
  try {
    const lats = ALMATY_GRID.map((p) => p.lat).join(",");
    const lngs = ALMATY_GRID.map((p) => p.lng).join(",");

    const url = new URL(OPEN_METEO_BASE);
    url.searchParams.set("latitude", lats);
    url.searchParams.set("longitude", lngs);
    url.searchParams.set("current", "pm2_5,pm10");
    url.searchParams.set("domains", "cams_global");
    url.searchParams.set("timezone", "Asia/Almaty");

    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 }, // Cache 1 hour (CAMS updates ~every 12h)
    });

    if (!res.ok) {
      console.error("[air-quality] Open-Meteo error:", res.status, await res.text());
      return NextResponse.json(
        { error: "Failed to fetch air quality data" },
        { status: 502 }
      );
    }

    const raw = await res.json();

    // Multiple coords return array; single returns object
    const items: OpenMeteoResponse[] = Array.isArray(raw) ? raw : [raw];

    const points: AirQualityPoint[] = items.map((item, i) => {
      const grid = ALMATY_GRID[i] ?? { lat: item.latitude, lng: item.longitude };
      const pm25 = item.current?.pm2_5 ?? null;
      const time = item.current?.time ?? new Date().toISOString();
      return toAirQualityPoint(grid.lat, grid.lng, pm25, time);
    });

    return NextResponse.json(points);
  } catch (err) {
    console.error("[air-quality] Fetch error:", err);
    return NextResponse.json(
      { error: "Air quality service unavailable" },
      { status: 503 }
    );
  }
}
