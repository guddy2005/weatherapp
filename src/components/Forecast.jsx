"use client";

import { useState, useEffect } from "react";

export default function Forecast({ city }) {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const fetchForecast = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=YOUR_API_KEY&units=metric`
        );
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();

        // 3-day summary nikalna
        const dailyData = {};
        data.list.forEach((item) => {
          const date = item.dt_txt.split(" ")[0];
          if (!dailyData[date]) dailyData[date] = [];
          dailyData[date].push(item);
        });

        const threeDays = Object.keys(dailyData)
          .slice(0, 3)
          .map((date) => {
            const temps = dailyData[date].map((d) => d.main.temp);
            const minTemp = Math.min(...temps);
            const maxTemp = Math.max(...temps);
            const weather = dailyData[date][0].weather[0]; // first entry weather
            return {
              date,
              minTemp,
              maxTemp,
              weather,
            };
          });

        setForecast(threeDays);
      } catch (err) {
        setError(err.message);
        setForecast([]);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [city]);

  if (loading) return <p>Loading forecast...</p>;
  if (error) return <p>{error}</p>;
  if (!forecast.length) return null;

  return (
    <div className="flex gap-4 mt-4">
      {forecast.map((day) => (
        <div key={day.date} className="p-4 bg-blue-200 rounded shadow">
          <h3>{day.date}</h3>
          <p>{day.weather.main}</p>
          <p>Min: {day.minTemp}°C | Max: {day.maxTemp}°C</p>
        </div>
      ))}
    </div>
  );
}
