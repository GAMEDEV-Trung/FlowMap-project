import { useEffect, useState } from 'react';

interface WeatherDetailsProps {
  location: { lat: number; lng: number; name: string } | null;
  currentTime: Date;
}

export function WeatherDetails({ location, currentTime }: WeatherDetailsProps) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(true); // Trạng thái ẩn/hiện
  
  const OWM_KEY = "e6a9ac520f15ef26ef5a4d86d1006ce9";

  useEffect(() => {
    if (!location) return;
    setLoading(true);
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lng}&units=metric&appid=${OWM_KEY}`)
      .then(res => res.json())
      .then(weather => {
        setData(weather);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [location]);

  if (!location || !data) return null;

  // Nếu đang ẩn, chỉ hiển thị nút "Hiện" nhỏ gọn
  if (!isVisible) {
    return (
      <button 
        onClick={() => setIsVisible(true)}
        className="absolute right-6 bottom-32 z-[1001] bg-[#232732]/90 p-3 rounded-full border border-white/10 text-white hover:bg-blue-600 transition-all shadow-xl"
        title="Hiện chi tiết"
      >
        📊
      </button>
    );
  }

  return (
    /* Thay đổi: bottom-32 để nằm trên thanh Timeline và right-6 để vào góc phải */
    <div className="absolute right-6 bottom-32 w-80 bg-[#232732]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-white z-[1001] shadow-2xl transition-all">
      
      {/* Nút Đóng (Ẩn) */}
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-3 right-3 text-gray-400 hover:text-white text-lg"
      >
        ✕
      </button>

      <div className="mb-3">
        <h2 className="text-lg font-bold truncate pr-6">{location.name}</h2>
        <p className="text-[10px] text-gray-400">{currentTime.toLocaleString()}</p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl font-bold">{Math.round(data.main.temp)}°</div>
        <div className="flex flex-col">
          <span className="text-sm capitalize font-medium">{data.weather[0].description}</span>
          <span className="text-xl">🌤️</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
          <p className="text-[9px] text-gray-400 uppercase">Gió</p>
          <p className="text-xs font-semibold">{data.wind.speed} m/s</p>
        </div>
        <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
          <p className="text-[9px] text-gray-400 uppercase">Độ ẩm</p>
          <p className="text-xs font-semibold">{data.main.humidity}%</p>
        </div>
        <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
          <p className="text-[9px] text-gray-400 uppercase">Áp suất</p>
          <p className="text-xs font-semibold">{data.main.pressure} hPa</p>
        </div>
        <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
          <p className="text-[9px] text-gray-400 uppercase">Tầm nhìn</p>
          <p className="text-xs font-semibold">{data.visibility / 1000} km</p>
        </div>
      </div>
    </div>
  );
}