# Almaty Air & Traffic Map

Web app showing a map of Almaty (Kazakhstan) with optional air pollution stations and traffic. Uses **Yandex Maps** (JavaScript API v3).

## Tech stack

- **Frontend:** Next.js 14, TypeScript, App Router, React 18, Tailwind CSS
- **Map:** Yandex Maps JavaScript API v3 (loaded via script; React via `@yandex/ymaps3-reactify` in runtime)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Yandex Maps API key**

   - Go to [Yandex Developer](https://developer.tech.yandex.com/), create a key.
   - Enable **JavaScript API and HTTP Geocoder** for the key.
   - Set HTTP Referer restriction (e.g. `http://localhost:3000/*` for dev).
   - Copy `.env.local.example` to `.env.local` and set:

   ```env
   NEXT_PUBLIC_YANDEX_MAPS_API_KEY=your_yandex_maps_api_key
   ```

3. **Run dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Features

- Full-screen Yandex map centered on Almaty (43.238949, 76.889709).
- **Show air pollution:** fetches `/api/air-quality` and draws colored circles by PM2.5 (green → yellow → orange → red → dark red).
- **Show traffic:** toggles the map scheme to show traffic when supported by the API.

## Project structure

- `app/page.tsx` — Home page with toggles and Map (Map loaded with `dynamic`, `ssr: false`).
- `app/layout.tsx` — Loads Yandex Maps script when API key is set.
- `components/Map.tsx` — Yandex map (YMap), scheme layer, and pollution circles.
- `app/api/air-quality/route.ts` — API route (mocked data for Almaty stations).
- `types/air-quality.ts` — Shared TypeScript types.

## API: `/api/air-quality`

Returns JSON: `[{ lat, lng, value, unit, date }, ...]`. Value is PM2.5 in µg/m³. Replace the mock in `app/api/air-quality/route.ts` with a real source (e.g. OpenAQ, WAQI) when needed.
