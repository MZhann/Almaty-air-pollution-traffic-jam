# Almaty Air & Traffic Map

Web app for Almaty (Kazakhstan) showing air pollution (PM2.5) and traffic congestion on an interactive map. Helps residents plan routes and understand air quality conditions.

## Tech stack

- **Frontend:** Next.js 14, TypeScript, App Router, React 18, Tailwind CSS
- **Map:** Leaflet + OpenStreetMap (free, no API key)
- **Air quality:** Open-Meteo Air Quality API (CAMS global, free, no API key)
- **Weather:** Open-Meteo Weather API (temperature, wind, humidity)
- **Traffic:** TomTom Traffic Flow (optional, free API key)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.local.example` to `.env.local`:

   ```bash
   cp .env.local.example .env.local
   ```

   - **Map & air quality:** No keys required. Leaflet uses OpenStreetMap; air data comes from Open-Meteo.
   - **Traffic layer (optional):** Add your TomTom API key to enable "Show traffic":
     ```env
     NEXT_PUBLIC_TOMTOM_API_KEY=your_tomtom_api_key
     ```
     Get a free key at [TomTom Developer](https://developer.tomtom.com/).

3. **Run dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Features

- **Map:** Full-screen Leaflet map centered on Almaty (43.238949, 76.889709).
- **Show air pollution:** Displays PM2.5 from Open-Meteo as colored circles (green → yellow → orange → red by severity).
- **Show traffic:** TomTom traffic flow overlay on roads (requires API key).
- **Air Quality panel (right):** Collapsible panel with US AQI, health advice, cigarette-equivalent analogy, wear/mask recommendations, and current weather (temp, wind, humidity).
- **Info brochure (top center):** Expandable "Больше информации" panel with explanatory text in Russian about PM2.5, traffic causes in Almaty, and project goals.

## Project structure

- `app/page.tsx` — Home page with controls and map.
- `app/layout.tsx` — Root layout.
- `components/Map.tsx` — Leaflet map, OSM base, optional TomTom traffic, pollution circles.
- `components/AirQualityPanel.tsx` — Right-side air quality + weather panel.
- `components/InfoBrochure.tsx` — Top-center expandable info brochure (Russian).
- `app/api/air-quality/route.ts` — Fetches PM2.5 from Open-Meteo (CAMS global).
- `app/api/weather/route.ts` — Fetches current weather from Open-Meteo.
- `types/air-quality.ts` — Shared TypeScript types.

## APIs

| Service      | Purpose           | API key   |
|-------------|-------------------|-----------|
| OpenStreetMap | Base map tiles  | No        |
| Open-Meteo (Air) | PM2.5, PM10   | No        |
| Open-Meteo (Weather) | Temp, wind, humidity | No |
| TomTom      | Traffic flow      | Yes (optional) |

## License

MIT
