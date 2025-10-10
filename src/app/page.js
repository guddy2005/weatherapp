"use client";

import { useState } from 'react';
import WeatherCard from '../components/WeatherCard';
import SearchBar from '../components/SearchBar';
import { FaSpinner } from 'react-icons/fa';

export default function Home() {
  const [weatherData, setWeatherData] = useState(null); // Weather info store karega
  const [loading, setLoading] = useState(false);        // Spinner control
  const [error, setError] = useState(null);             // Error handle

  // API fetch function
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/weather?city=${city}`);
      if(!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeatherData(data); 
    } catch(err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen space-y-6 p-4'>
      <SearchBar fetchWeather={fetchWeather} />
      {loading && <FaSpinner className="animate-spin" />}
      {error && <p>{error}</p>}
      {weatherData && <WeatherCard data={weatherData}  />}
    </div>
  )
}
