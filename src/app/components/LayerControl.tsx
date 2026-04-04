import { Wind, Thermometer, CloudRain, Cloud, Gauge, Satellite, X, Layers } from 'lucide-react';
import { useState } from 'react';

interface LayerControlProps {
  selectedLayer: string;
  onLayerChange: (layer: string) => void;
}

const layers = [
  { id: 'wind', name: 'Wind', icon: Wind },
  { id: 'temperature', name: 'Temp', icon: Thermometer },
  { id: 'precipitation', name: 'Rain', icon: CloudRain },
  { id: 'clouds', name: 'Clouds', icon: Cloud },
  { id: 'pressure', name: 'Pressure', icon: Gauge },
  { id: 'satellite', name: 'Satellite', icon: Satellite },
];

export function LayerControl({ selectedLayer, onLayerChange }: LayerControlProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="absolute top-4 right-4 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl p-3 text-white hover:bg-[#252538] transition-colors"
        title="Show Layer Control"
      >
        <Layers className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="absolute top-4 right-4 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border border-white/10 rounded-lg shadow-2xl">
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
        <span className="text-sm font-medium text-white">Layers</span>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
          title="Hide Layer Control"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-2 space-y-1">
        {layers.map((layer) => {
          const Icon = layer.icon;
          const isActive = selectedLayer === layer.id;
          
          return (
            <button
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all ${
                isActive
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                  : 'text-gray-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{layer.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}