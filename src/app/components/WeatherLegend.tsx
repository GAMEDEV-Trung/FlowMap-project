import { X, Wind } from 'lucide-react';
import { useState } from 'react';

interface WeatherLegendProps {
  layer: string;
}

const legends = {
  wind: {
    title: 'Wind Speed',
    unit: 'km/h',
    scale: [
      { color: '#00ffff', value: '0-10' },
      { color: '#00ff00', value: '10-20' },
      { color: '#ffff00', value: '20-30' },
      { color: '#ff9900', value: '30-40' },
      { color: '#ff0000', value: '40+' },
    ],
  },
  temperature: {
    title: 'Temperature',
    unit: '°C',
    scale: [
      { color: '#0000ff', value: '<0' },
      { color: '#00ffff', value: '0-10' },
      { color: '#00ff00', value: '10-20' },
      { color: '#ffff00', value: '20-30' },
      { color: '#ff0000', value: '>30' },
    ],
  },
  precipitation: {
    title: 'Precipitation',
    unit: 'mm/h',
    scale: [
      { color: '#e0f0ff', value: '0-1' },
      { color: '#99ccff', value: '1-2' },
      { color: '#3399ff', value: '2-5' },
      { color: '#0066cc', value: '5-10' },
      { color: '#003399', value: '10+' },
    ],
  },
  clouds: {
    title: 'Cloud Cover',
    unit: '%',
    scale: [
      { color: '#ffffff', value: '0-20' },
      { color: '#cccccc', value: '20-40' },
      { color: '#999999', value: '40-60' },
      { color: '#666666', value: '60-80' },
      { color: '#333333', value: '80-100' },
    ],
  },
  pressure: {
    title: 'Pressure',
    unit: 'hPa',
    scale: [
      { color: '#ff0000', value: '<980' },
      { color: '#ff9900', value: '980-1000' },
      { color: '#ffff00', value: '1000-1020' },
      { color: '#00ff00', value: '1020-1040' },
      { color: '#0000ff', value: '>1040' },
    ],
  },
};

export function WeatherLegend({ layer }: WeatherLegendProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (layer === 'satellite') {
    return null;
  }

  const legend = legends[layer as keyof typeof legends];

  if (!legend) {
    return null;
  }

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="absolute bottom-20 left-4 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl p-3 text-white hover:bg-[#252538] transition-colors"
        title="Show Legend"
      >
        <Wind className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="absolute bottom-20 left-4 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
        <span className="text-sm font-medium text-white">Legend</span>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
          title="Hide Legend"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3">
        <div className="text-sm text-white mb-2">
          {legend.title} ({legend.unit})
        </div>
        <div className="space-y-1.5">
          {legend.scale.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-8 h-4 rounded border border-white/20"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-300">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}