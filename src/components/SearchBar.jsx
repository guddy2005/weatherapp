"use client";

import { useState, useEffect } from "react";
import { FaSearchLocation } from "react-icons/fa";

const SearchBar = ({ fetchWeather }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query.trim());
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  // Fetch suggestions dynamically
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 2) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }
      try {
        const res = await fetch(`/api/geo?q=${query}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data);
          setShowSuggestions(true);
        }
      } catch (err) {
        console.error("Geo fetch error:", err);
      }
    };

    const timeout = setTimeout(fetchSuggestions, 400);
    return () => clearTimeout(timeout);
  }, [query]);

  const handleSuggestionClick = (s) => {
    const fullName = `${s.name}${s.state ? ", " + s.state : ""}, ${s.country}`;
    setQuery(fullName);
    fetchWeather({ lat: s.lat, lon: s.lon, name: fullName });
    setShowSuggestions(false);
    setSuggestions([]);
  };

  // Random quotes
  const quotes = [
    "Weather is like your mood, unpredictable! 😅",
    "Don't worry, be cloudy! ☁️",
    "Sunshine mixed with a little bit of sarcasm 🌤️",
    "Rain or shine, coffee is fine ☕",
    "Forecast: 100% chance of awesomeness 😎",
  ];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="w-full max-w-lg flex flex-col items-center justify-start mt-2 relative search-container">
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-center mb-2 drop-shadow-xl animate-pulse">
        Welcome to Skybae
      </h2>
      <p className="text-center text-black text-lg md:text-xl drop-shadow-md mb-2 px-3 py-1">
        Get real-time forecasts instantly
      </p>
      <p className="text-center text-gray-100 italic text-sm md:text-base mb-6 bg-gradient-to-r from-purple-700/30 via-pink-700/30 to-cyan-700/30 backdrop-blur-sm rounded-md inline-block px-3 py-1">
        "{randomQuote}"
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex items-center w-full bg-black/20 rounded-full shadow-inner border border-white/30 relative z-10"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city, state, or country..."
          className="rounded-l-full w-full py-3 px-5 text-white bg-black/20 focus:outline-none placeholder-gray-300"
        />
        <button
          type="submit"
          className="text-white rounded-full p-3 hover:text-black focus:outline-none transition-colors"
        >
          <FaSearchLocation size={20} />
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute top-[100%] mt-2 bg-white/40 backdrop-blur-md rounded-xl shadow-lg w-full max-w-lg overflow-hidden z-50">
          {suggestions.map((s, idx) => (
            <li
              key={idx}
              onClick={() => handleSuggestionClick(s)}
              className="px-5 py-2 cursor-pointer hover:bg-black/10 text-black transition-colors"
            >
              {s.name}
              {s.state ? `, ${s.state}` : ""}, {s.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
