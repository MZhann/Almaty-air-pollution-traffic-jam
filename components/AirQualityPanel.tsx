"use client";

import { useEffect, useState } from "react";

/** Convert PM2.5 (µg/m³) to US AQI */
function pm25ToAqi(pm25: number): number {
  const breakpoints = [
    [0, 12, 0, 50],
    [12.1, 35.4, 51, 100],
    [35.5, 55.4, 101, 150],
    [55.5, 150.4, 151, 200],
    [150.5, 250.4, 201, 300],
    [250.5, 500.4, 301, 500],
  ] as const;
  for (const [bpLo, bpHi, aqiLo, aqiHi] of breakpoints) {
    if (pm25 <= bpHi) {
      return Math.round(((aqiHi - aqiLo) / (bpHi - bpLo)) * (pm25 - bpLo) + aqiLo);
    }
  }
  return 500;
}

export interface AirQualityAdvice {
  level: string;
  shortWarning: string;
  text: string;
  analogy: string;
  wearAdvice: string;
  /** Solid background for top section (reference style) */
  sectionBg: string;
  /** Darker box for AQI number */
  aqiBoxBg: string;
  /** Face icon: smile | neutral | frown | danger */
  faceIcon: "smile" | "neutral" | "frown" | "danger";
  textColor: string;
}

function getAirQualityAdvice(pm25: number): AirQualityAdvice {
  if (pm25 <= 12)
    return {
      level: "Good",
      shortWarning: "Good air quality",
      text: "Feel free to walk and enjoy outdoor activities.",
      analogy: "The air is clean and fresh. Like taking a breath in the mountains.",
      wearAdvice: "No mask needed. Dress as you like.",
      sectionBg: "bg-emerald-500",
      aqiBoxBg: "bg-emerald-600",
      textColor: "text-white",
      faceIcon: "smile",
    };
  if (pm25 <= 35)
    return {
      level: "Moderate",
      shortWarning: "Acceptable for most",
      text: "Air is a bit dusty but OK for most people. Sensitive people may want to take it easy outdoors.",
      analogy: `Breathing outside all day is roughly like smoking about ${Math.max(1, Math.round(pm25 / 22))} cigarette${Math.round(pm25 / 22) > 1 ? "s" : ""} — tiny particles add up.`,
      wearAdvice: "No mask needed for most. If you have asthma or feel irritation, a simple mask or scarf can help.",
      sectionBg: "bg-amber-500",
      aqiBoxBg: "bg-amber-600",
      textColor: "text-white",
      faceIcon: "neutral",
    };
  if (pm25 <= 55)
    return {
      level: "Unhealthy for sensitive",
      shortWarning: "Harmful for vulnerable groups",
      text: "The air is noticeably dirty. Cut down on jogging, biking, or long walks.",
      analogy: `Breathing this air all day is like smoking about ${Math.round(pm25 / 20)} cigarette${Math.round(pm25 / 20) > 1 ? "s" : ""} — your lungs are taking in a lot of fine dust.`,
      wearAdvice: "Wear a face mask (surgical or KN95) if you go outside. Keep a scarf handy.",
      sectionBg: "bg-orange-500",
      aqiBoxBg: "bg-orange-600",
      textColor: "text-white",
      faceIcon: "frown",
    };
  if (pm25 <= 150)
    return {
      level: "Unhealthy",
      shortWarning: "Harmful to health",
      text: "The air is dirty and bad for your lungs. Avoid sports, long walks, or heavy work outside.",
      analogy: `Just by breathing outside, it's like smoking ${Math.round(pm25 / 25)}–${Math.round(pm25 / 20)} cigarettes a day. The air is visibly hazy.`,
      wearAdvice: "Wear an N95 or KN95 mask if you go out. Close windows. Use an air purifier if you have one.",
      sectionBg: "bg-red-500",
      aqiBoxBg: "bg-red-600",
      textColor: "text-white",
      faceIcon: "frown",
    };
  return {
    level: "Very unhealthy",
    shortWarning: "Dangerous — stay indoors",
    text: "The air is dangerous. Stay indoors as much as possible.",
    analogy: `Breathing this air is like smoking ${Math.max(5, Math.round(pm25 / 25))}+ cigarettes a day. The air is thick and harmful.`,
    wearAdvice: "Wear an N95 or better mask. Keep all windows closed. Use air purifier.",
    sectionBg: "bg-red-700",
    aqiBoxBg: "bg-red-800",
    textColor: "text-white",
    faceIcon: "danger",
  };
}

function FaceIcon({ type }: { type: "smile" | "neutral" | "frown" | "danger" }) {
  const className = "h-10 w-10 shrink-0";
  if (type === "smile")
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    );
  if (type === "neutral")
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="8" y1="15" x2="16" y2="15" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    );
  if (type === "frown")
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    );
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    </svg>
  );
}

interface AirQualityPanelProps {
  loading: boolean;
  error: string | null;
  pointCount: number;
  maxPm25: number;
  visible: boolean;
}

interface WeatherData {
  temp: number;
  humidity: number;
  windKmh: number;
}

export function AirQualityPanel({
  loading,
  error,
  pointCount,
  maxPm25,
  visible,
}: AirQualityPanelProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    if (!visible || !isOpen) return;
    fetch("/api/weather")
      .then((r) => r.ok ? r.json() : null)
      .then(setWeather)
      .catch(() => setWeather(null));
  }, [visible, isOpen]);

  if (!visible) return null;

  return (
    <div className="absolute right-4 top-4 z-10 w-80 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-lg backdrop-blur-sm">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-white px-4 py-3 text-left transition-colors hover:bg-slate-50"
      >
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="font-semibold text-slate-800">Air Quality & Weather</span>
        </div>
        <svg
          className={`h-5 w-5 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100">
          {loading && (
            <div className="flex items-center gap-2 bg-white px-4 py-6 text-amber-600">
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm">Loading air quality…</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 bg-white px-4 py-4">
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-red-700">
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}

          {!loading && !error && pointCount > 0 && (() => {
            const advice = getAirQualityAdvice(maxPm25);
            const aqi = pm25ToAqi(maxPm25);
            return (
              <>
                {/* Air quality section - colored top (reference style) */}
                <div className={`${advice.sectionBg} px-4 py-4 ${advice.textColor}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <div className={`flex flex-col items-center justify-center rounded-lg ${advice.aqiBoxBg} px-3 py-2`}>
                        <span className="text-2xl font-bold">{aqi}</span>
                        <span className="text-[10px] opacity-90">AQI US</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold leading-tight">{advice.shortWarning}</p>
                        <p className="mt-1 text-xs opacity-90">Main pollutant: PM2.5 — {maxPm25} µg/m³</p>
                        <p className="mt-0.5 text-[10px] opacity-80">{pointCount} stations</p>
                      </div>
                    </div>
                    <FaceIcon type={advice.faceIcon} />
                  </div>
                </div>

                {/* Advice & weather - white section */}
                <div className="space-y-0">
                  <div className="border-b border-slate-100 bg-slate-50/50 px-4 py-3">
                    <p className="text-sm text-slate-700">{advice.text}</p>
                    <p className="mt-1.5 text-xs italic text-slate-600">&ldquo;{advice.analogy}&rdquo;</p>
                    <p className="mt-2 text-xs font-medium text-slate-700">
                      What to wear: <span className="font-normal">{advice.wearAdvice}</span>
                    </p>
                  </div>

                  {/* Weather row */}
                  {weather && (
                    <div className="flex items-center justify-around gap-2 border-t border-slate-100 bg-white px-4 py-3 text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                        <span className="text-sm font-medium">{weather.temp}°</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        <span className="text-sm font-medium">{weather.windKmh} km/h</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2.69C8.5 6.5 5 10 5 14c0 3.87 3.13 7 7 7s7-3.13 7-7c0-4-3.5-7.5-7-11.31z" />
                        </svg>
                        <span className="text-sm font-medium">{weather.humidity}%</span>
                      </div>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
