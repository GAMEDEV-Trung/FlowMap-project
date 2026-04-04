import React from 'react';
import { SearchPanel } from './SearchPanel';

interface TopBarProps {
  onShowForecast?: () => void;
  onLocationSelect: (location: { lat: number; lng: number; name: string }) => void;
}

export function TopBar({ onShowForecast, onLocationSelect }: TopBarProps) {
  return (
    <div className="relative w-full h-[57px] flex-shrink-0 bg-[#232732] border-b border-white/10 z-[1002] flex items-center justify-between px-4">
      
      {/* TRÁI: Logo ứng dụng */}
      <div className="flex items-center gap-6">
        <div className="text-white font-bold text-xl flex items-center gap-2">
          <span className="text-blue-400">🌤️ Flow</span> Map
        </div>
      </div>
      
      {/* PHẢI: Thanh Tìm kiếm + Nút Dự báo + Avatar người dùng */}
      <div className="flex items-center gap-3">
        
        {/* Nhúng thanh tìm kiếm vào đây */}
        <SearchPanel onLocationSelect={onLocationSelect} />

        {onShowForecast && (
          <button 
            onClick={onShowForecast}
            className="px-4 py-1.5 bg-transparent hover:bg-white/5 border border-white/10 text-white text-sm rounded-lg shadow-sm font-semibold transition-all flex items-center gap-2"
          >
            <span className="text-lg opacity-80">📊</span>
            <span>Dự báo chi tiết</span>
          </button>
        )}

        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold cursor-pointer ml-2">
          U
        </div>
      </div>

    </div>
  );
}