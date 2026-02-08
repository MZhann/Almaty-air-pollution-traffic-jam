"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { AirQualityPanel } from "@/components/AirQualityPanel";
import { InfoBrochure } from "@/components/InfoBrochure";

const Map = dynamic(() => import("@/components/Map").then((m) => ({ default: m.Map })), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-600">
      Loading map…
    </div>
  ),
});

interface AirQualityStatus {
  loading: boolean;
  error: string | null;
  pointCount: number;
  maxPm25: number;
}

export default function Home() {
  const [showAirPollution, setShowAirPollution] = useState(false);
  const [showTraffic, setShowTraffic] = useState(false);
  const [airQualityStatus, setAirQualityStatus] = useState<AirQualityStatus>({
    loading: false,
    error: null,
    pointCount: 0,
    maxPm25: 0,
  });

  const handleAirQualityStatus = useCallback((status: AirQualityStatus) => {
    setAirQualityStatus(status);
  }, []);

  return (
    <main className="relative h-screen w-full">
      <div className="absolute inset-0 z-0">
        <Map
          showTraffic={showTraffic}
          showAirPollution={showAirPollution}
          onAirQualityStatus={handleAirQualityStatus}
        />
      </div>

      {/* Top center - info brochure */}
      <InfoBrochure />

      {/* Left panel - map controls */}
      <div className="absolute left-4 top-4 z-10 flex flex-col gap-2 rounded-xl border border-slate-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
        <h1 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <svg className="h-5 w-5 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Almaty Air & Traffic Map
        </h1>

        <div className="my-1 h-px bg-slate-200" />

        <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-50">
          <input
            type="checkbox"
            checked={showAirPollution}
            onChange={(e) => setShowAirPollution(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="text-sm font-medium text-slate-700">Show air pollution</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-50">
          <input
            type="checkbox"
            checked={showTraffic}
            onChange={(e) => setShowTraffic(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
          <span className="text-sm font-medium text-slate-700">Show traffic</span>
        </label>

        {showTraffic && (
          <p className="px-2 text-xs text-slate-500">
            Traffic uses TomTom. Add <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">NEXT_PUBLIC_TOMTOM_API_KEY</code> to .env.local.
          </p>
        )}
      </div>

      {/* Right panel - collapsible air quality advisory */}
      <AirQualityPanel
        loading={airQualityStatus.loading}
        error={airQualityStatus.error}
        pointCount={airQualityStatus.pointCount}
        maxPm25={airQualityStatus.maxPm25}
        visible={showAirPollution}
      />
    </main>
  );
}
