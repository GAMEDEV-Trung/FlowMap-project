import { useState } from 'react';

interface SearchPanelProps {
  onLocationSelect: (location: { lat: number; lng: number; name: string }) => void;
}

export function SearchPanel({ onLocationSelect }: SearchPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const OWM_KEY = "e6a9ac520f15ef26ef5a4d86d1006ce9"; // Khóa API của bạn

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      // Sử dụng Geocoding API của OpenWeatherMap để tìm tọa độ
      const response = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${searchQuery}&limit=1&appid=${OWM_KEY}`
      );
      const data = await response.json();

      if (data && data.length > 0) {
        onLocationSelect({
          lat: data[0].lat,
          lng: data[0].lon,
          name: `${data[0].name}, ${data[0].country}`
        });
        setSearchQuery(''); // Xóa nội dung tìm kiếm sau khi chọn
      } else {
        alert("Không tìm thấy địa điểm!");
      }
    } catch (error) {
      console.error("Lỗi tìm kiếm:", error);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-64 flex items-center">
      <span className="absolute left-3 text-gray-400">🔍</span>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Tìm kiếm địa điểm..."
        className="w-full bg-[#1a1d29] text-white pl-9 pr-4 py-1.5 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500 text-sm transition-all"
      />
    </form>
  );
}