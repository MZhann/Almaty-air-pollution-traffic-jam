import { NextResponse } from "next/server";

const ALMATY = { lat: 43.238949, lng: 76.889709 };

export async function GET() {
  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(ALMATY.lat));
    url.searchParams.set("longitude", String(ALMATY.lng));
    url.searchParams.set("current", "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code");
    url.searchParams.set("timezone", "Asia/Almaty");

    const res = await fetch(url.toString(), { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();

    return NextResponse.json({
      temp: Math.round(data.current.temperature_2m),
      humidity: data.current.relative_humidity_2m,
      windKmh: Math.round(data.current.wind_speed_10m),
    });
  } catch {
    return NextResponse.json({ error: "Weather unavailable" }, { status: 503 });
  }
}
