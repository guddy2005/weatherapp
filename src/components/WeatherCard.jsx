// app/components/WeatherCard.jsx
import { FaTemperatureHigh } from "react-icons/fa";
import { WiHumidity, WiStrongWind } from "react-icons/wi";

const weatherThemes = {
  Clear: ["#fcd34d", "#f97316", "#ed5252ff"], // yellow-orange-red
  Clouds: ["#6b7280", "#4b5563", "#374151"], // gray gradient
  Rain: ["#3b82f6", "#2563eb", "#1d4ed8"], // blue gradient
  Drizzle: ["#60a5fa", "#3b82f6", "#2563eb"],
  Thunderstorm: ["#7c3aed", "#4338ca", "#1e3a8a"], // purple-blue
  Snow: ["#a5f3fc", "#ffffff", "#cffafe"], // light blue-white
  Mist: ["#d1d5db", "#9ca3af", "#6b7280"], // misty gray
  Default: ["#4b5563", "#374151", "#1f2937"],
};

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const { name, main, weather, wind, sys } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  const weatherMain = weather[0].main;
  const colors = weatherThemes[weatherMain] || weatherThemes.Default;

  return (
    <div
      className="w-full max-w-md mx-auto rounded-2xl p-4 sm:p-6 text-white shadow-2xl border border-white/20 backdrop-blur-xl mb-25 overflow-hidden"
      style={{
        background: `linear-gradient(270deg, ${colors.join(", ")})`,
        backgroundSize: "600% 600%",
        animation: "gradientMove 12s ease infinite",
      }}
    >
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">{name}, {sys.country}</h2>
          <p className="text-gray-100 text-sm sm:text-base">{currentDate}</p>
        </div>
        <span className="text-2xl sm:text-3xl">📍</span>
      </div>

      {/* Middle Section */}
      <div className="flex flex-col items-center my-4 sm:my-6">
        <img
          src={iconUrl}
          alt={weather[0].description}
          className="w-20 h-20 sm:w-26 sm:h-26 -my-2 sm:-my-4 animate-pulse"
        />
        <p className="text-4xl sm:text-6xl font-bold">{Math.round(main.temp)}°C</p>
        <p className="text-lg sm:text-xl capitalize">{weather[0].description}</p>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col sm:flex-row justify-around text-center border-t border-white/20 pt-4 gap-4 sm:gap-0">
        {[{
          icon: <FaTemperatureHigh className="text-2xl sm:text-2xl animate-pulse" />,
          value: `${Math.round(main.feels_like)}°C`,
          label: "Feels Like"
        },{
          icon: <WiHumidity className="text-3xl sm:text-3xl animate-pulse" />,
          value: `${main.humidity}%`,
          label: "Humidity"
        },{
          icon: <WiStrongWind className="text-3xl sm:text-3xl animate-pulse" />,
          value: `${wind.speed} m/s`,
          label: "Wind"
        }].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            {item.icon}
            <p className="font-semibold text-lg">{item.value}</p>
            <p className="font-light text-sm text-gray-100">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Inline keyframes for gradient animation */}
      <style jsx>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default WeatherCard;
