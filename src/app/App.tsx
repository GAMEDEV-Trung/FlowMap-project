import { useState } from 'react';
import { WeatherMap } from './components/WeatherMap';
import { LayerControl } from './components/LayerControl';
import { WeatherDetails } from './components/WeatherDetails';
import { TimelineControl } from './components/TimelineControl';
import { TopBar } from './components/TopBar';
import { WeatherLegend } from './components/WeatherLegend';
import { WeatherForecast } from './components/WeatherForecast';

export default function App() {
  const [currentView, setCurrentView] = useState<'map' | 'forecast'>('map');
  const [selectedLayer, setSelectedLayer] = useState('wind');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
    name: string;
  } | null>({
    lat: 21.0285,
    lng: 105.8542,
    name: 'Hanoi, Vietnam',
  });
  
  const [mapCenter, setMapCenter] = useState<[number, number]>([21.0285, 105.8542]);
  const [mapZoom, setMapZoom] = useState(6);

  const handleLocationSelect = (location: { lat: number; lng: number; name: string }) => {
    setSelectedLocation(location);
    setMapCenter([location.lat, location.lng]);
    setMapZoom(8);
  };

  if (currentView === 'forecast') {
    return <WeatherForecast onBackToMap={() => setCurrentView('map')} />;
  }

  return (
    <div className="w-full h-screen bg-[#1a1d29] flex flex-col overflow-hidden">
      
      {/* 1. TopBar hiện tại nhận cả 2 chức năng: Chuyển trang và Tìm kiếm */}
      <TopBar 
        onShowForecast={() => setCurrentView('forecast')} 
        onLocationSelect={handleLocationSelect}
      />
      
      {/* 2. Phần không gian Bản đồ */}
      <div className="relative flex-1 w-full z-0">
        
        <div className="absolute inset-0 z-0">
          <WeatherMap
            layer={selectedLayer}
            center={mapCenter}
            zoom={mapZoom}
            selectedLocation={selectedLocation || undefined}
          />
        </div>

        {/* Đã xóa SearchPanel ở đây vì nó đã chuyển lên TopBar */}
        <LayerControl selectedLayer={selectedLayer} onLayerChange={setSelectedLayer} />
        <WeatherDetails location={selectedLocation} currentTime={currentTime} />
        <TimelineControl currentTime={currentTime} onTimeChange={setCurrentTime} />
        <WeatherLegend layer={selectedLayer} />
      </div>

    </div>
  );
}