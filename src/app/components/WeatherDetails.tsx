import { Wind, Droplets, Eye, Gauge, Thermometer, ArrowDown, X, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface WeatherDetailsProps {
  location: { lat: number; lng: number; name: string } | null;
  currentTime: Date;
}

export function WeatherDetails({ location, currentTime }: WeatherDetailsProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!location) {
    return null;
  }

  // Mock weather data - in a real app, this would come from an API
  const weatherData = {
    temperature: 22,
    feelsLike: 20,
    windSpeed: 12,
    windDirection: 'NE',
    humidity: 65,
    pressure: 1013,
    visibility: 10,
    precipitation: 0,
    uvIndex: 5,
    dewPoint: 15,
  };

  const weatherDetails = [
    { icon: Wind, label: 'Wind', value: `${weatherData.windSpeed} km/h ${weatherData.windDirection}` },
    { icon: Droplets, label: 'Humidity', value: `${weatherData.humidity}%` },
    { icon: Gauge, label: 'Pressure', value: `${weatherData.pressure} hPa` },
    { icon: Eye, label: 'Visibility', value: `${weatherData.visibility} km` },
    { icon: Thermometer, label: 'Feels Like', value: `${weatherData.feelsLike}°C` },
    { icon: ArrowDown, label: 'Dew Point', value: `${weatherData.dewPoint}°C` },
  ];

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="absolute bottom-20 right-4 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl p-3 text-white hover:bg-[#252538] transition-colors"
        title="Show Weather Details"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="absolute bottom-20 right-4 z-[1000] w-80 bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-start justify-between">
        <div className="flex-1">
          <h2 className="text-lg text-white mb-1">{location.name}</h2>
          <p className="text-sm text-gray-400">
            {currentTime.toLocaleString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
          title="Hide Weather Details"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-5xl text-white mb-1">
              {weatherData.temperature}°
            </div>
            <div className="text-sm text-gray-400">Partly Cloudy</div>
          </div>
          <div className="text-6xl">🌤️</div>
        </div>
      </div>

      <div className="p-4 grid grid-cols-2 gap-3">
        {weatherDetails.map((detail) => {
          const Icon = detail.icon;
          return (
            <div
              key={detail.label}
              className="bg-white/5 rounded-lg p-3 border border-white/5"
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-gray-400">{detail.label}</span>
              </div>
              <div className="text-sm text-white">{detail.value}</div>
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>Updated 5 minutes ago</span>
          <span>UV Index: {weatherData.uvIndex}</span>
        </div>
      </div>
    </div>
  );
}