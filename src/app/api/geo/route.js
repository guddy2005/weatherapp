// app/api/geo/route.js
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");
    const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

    if (!query) {
      return new Response(JSON.stringify([]), { status: 200 });
    }

    // OpenWeather Geocoding API supports city, state, or country
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=3&appid=${API_KEY}`;
    const res = await fetch(geoUrl);
    if (!res.ok) {
      return new Response(JSON.stringify({ error: "Failed to fetch geolocation data" }), { status: 500 });
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
