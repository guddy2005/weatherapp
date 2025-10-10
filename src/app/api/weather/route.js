// app/api/weather/route.js
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city");
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
    let apiUrl = "";

    if (lat && lon) {
      apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else if (city) {
      apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    } else {
      return new Response(JSON.stringify({ error: "City or coordinates required" }), { status: 400 });
    }

    const res = await fetch(apiUrl);
    const data = await res.json();

    if (!res.ok) {
      return new Response(JSON.stringify({ error: data.message }), { status: res.status });
    }

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
