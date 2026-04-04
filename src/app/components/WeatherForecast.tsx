import { useState } from 'react';

interface WeatherForecastProps {
  onBackToMap: () => void;
}

export function WeatherForecast({ onBackToMap }: WeatherForecastProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const OWM_KEY = "e6a9ac520f15ef26ef5a4d86d1006ce9";

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      setError('');
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&units=metric&appid=${OWM_KEY}`
      );
      
      if (!response.ok) throw new Error('Không tìm thấy thành phố');
      
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError('Không thể tìm thấy địa điểm này. Vui lòng thử lại.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#1a1d29] via-[#24283b] to-[#1a1d29] text-white p-4 md:p-8">
      {/* Nút quay lại */}
      <button 
        onClick={onBackToMap}
        className="mb-8 flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/10 transition-all shadow-xl"
      >
        <span>←</span> Quay lại Bản đồ
      </button>

      <div className="max-w-4xl mx-auto">
        {/* Thanh tìm kiếm nâng cấp */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            Dự báo thời tiết
          </h1>
          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm thành phố (vd: Hanoi, Tokyo...)"
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-xl text-lg transition-all"
            />
            <button 
              type="submit" 
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all disabled:opacity-50"
              disabled={loading}
            >
              {loading ? '...' : 'Tìm'}
            </button>
          </form>
          {error && <p className="text-red-400 mt-4 animate-pulse">{error}</p>}
        </div>

        {weatherData ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Thẻ chính */}
            <div className="md:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
              <h2 className="text-3xl font-bold mb-1">{weatherData.name}, {weatherData.sys.country}</h2>
              <div className="text-8xl font-black my-6 text-white drop-shadow-2xl">
                {Math.round(weatherData.main.temp)}°
              </div>
              <p className="text-2xl text-blue-300 font-medium capitalize">
                {weatherData.weather[0].description}
              </p>
            </div>

            {/* Thẻ chỉ số phụ */}
            <div className="flex flex-col gap-4">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex items-center gap-4">
                <div className="text-3xl">💧</div>
                <div>
                  <p className="text-sm text-gray-400">Độ ẩm</p>
                  <p className="text-xl font-bold">{weatherData.main.humidity}%</p>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex items-center gap-4">
                <div className="text-3xl">💨</div>
                <div>
                  <p className="text-sm text-gray-400">Tốc độ gió</p>
                  <p className="text-xl font-bold">{weatherData.wind.speed} m/s</p>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex items-center gap-4">
                <div className="text-3xl">☀️</div>
                <div>
                  <p className="text-sm text-gray-400">Cảm giác như</p>
                  <p className="text-xl font-bold">{Math.round(weatherData.main.feels_like)}°C</p>
                </div>
              </div>
            </div>

            {/* Giả lập dự báo 5 ngày (Mẫu giao diện) */}
            <div className="col-span-1 md:col-span-3 mt-4">
              <h3 className="text-xl font-bold mb-4 px-2">Dự báo vài ngày tới</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {['Ngày mai', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'].map((day, i) => (
                  <div key={day} className="bg-white/5 p-4 rounded-2xl text-center border border-white/5">
                    <p className="text-sm text-gray-400 mb-2">{day}</p>
                    <div className="text-2xl mb-1">🌤️</div>
                    <p className="font-bold">{Math.round(weatherData.main.temp) + i}° / {Math.round(weatherData.main.temp) - 2 - i}°</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          !loading && (
            <div className="text-center py-20 opacity-30">
              <div className="text-8xl mb-4">🌍</div>
              <p className="text-xl">Nhập địa điểm để bắt đầu xem dự báo</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}