import { useEffect, useRef } from 'react';
import L from 'leaflet';

interface RainEffectProps {
  map: L.Map | null;
  layer: string;
}

export function RainEffect({ map, layer }: RainEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeLayers = ['precipitation', 'clouds', 'temperature', 'pressure'];

  useEffect(() => {
    if (!map || !activeLayers.includes(layer)) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    // BƯỚC 1: Đã giảm số lượng hạt từ 800 xuống 300 (bạn có thể thay đổi số này)
    const particles = Array.from({ length: 300 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      baseOpacity: Math.random() * 0.4 + 0.1,
      rSpeedX: -2 + Math.random() * 1.5,
      rSpeedY: 10 + Math.random() * 6,
      cSpeedX: 0.2 + Math.random() * 0.8,
      tSpeedY: Math.random() * 1.5 + 0.5,
      wobble: Math.random() * Math.PI * 2,
      pRadius: Math.random() * 20,
      pMaxRadius: 20 + Math.random() * 30,
      pSpeed: 0.2 + Math.random() * 0.5,
      life: Math.random() * 100, // Tuổi thọ hiện tại
      maxLife: 50 + Math.random() * 100 // Tuổi thọ tối đa
    }));

    const isEffectActiveAt = (lat: number, lng: number, type: string) => {
      if (type === 'precipitation') return Math.sin(lat * 1.5) * Math.cos(lng * 1.5) > 0.2;
      if (type === 'clouds') return Math.sin(lat * 0.8) * Math.cos(lng * 0.8) > 0.1;
      if (type === 'pressure') return Math.sin(lat * 1.2) * Math.cos(lng * 1.2) > 0.4;
      return true; 
    };

    const getSimulatedTemp = (lat: number, lng: number) => {
      const baseTemp = 32 - (Math.abs(lat) * 0.7); 
      const noise = Math.sin(lat * 0.1) * Math.cos(lng * 0.1) * 12; 
      return baseTemp + noise;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (layer === 'precipitation') {
        ctx.strokeStyle = 'rgba(120, 150, 200, 0.9)';
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
      }

      particles.forEach(p => {
        const lifeRatio = p.life / p.maxLife;
        const currentOpacity = p.baseOpacity * Math.sin(lifeRatio * Math.PI);

        const latLng = map.containerPointToLatLng(L.point(p.x, p.y));
        const isActive = isEffectActiveAt(latLng.lat, latLng.lng, layer);

        if (isActive) {
          if (layer === 'precipitation') {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.rSpeedX, p.y + p.rSpeedY);
          } else if (layer === 'clouds') {
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
            ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
            ctx.fill();
          } else if (layer === 'temperature') {
            const temp = getSimulatedTemp(latLng.lat, latLng.lng);
            let color = '';
            
            if (temp >= 25) color = `rgba(255, 60, 60, ${currentOpacity})`;
            else if (temp >= 15) color = `rgba(255, 150, 50, ${currentOpacity})`;
            else if (temp >= 0) color = `rgba(100, 200, 255, ${currentOpacity})`;
            else color = `rgba(50, 100, 255, ${currentOpacity})`;

            ctx.beginPath();
            ctx.fillStyle = color;
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (layer === 'pressure') {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(150, 200, 255, ${(1 - p.pRadius / p.pMaxRadius) * currentOpacity})`;
            ctx.lineWidth = 1;
            ctx.arc(p.x, p.y, p.pRadius, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // Cập nhật vị trí
        if (layer === 'precipitation') {
          p.x += p.rSpeedX;
          p.y += p.rSpeedY;
        } else if (layer === 'clouds') {
          p.x += p.cSpeedX;
        } else if (layer === 'temperature') {
          const temp = getSimulatedTemp(latLng.lat, latLng.lng);
          p.x += Math.sin(p.y * 0.05 + p.wobble) * 0.5;
          if (temp >= 15) p.y -= p.tSpeedY; 
          else p.y += p.tSpeedY * 0.5; 
        } else if (layer === 'pressure') {
          p.pRadius += p.pSpeed;
          if (p.pRadius > p.pMaxRadius) p.pRadius = 0;
        }

        // Giảm vòng đời của hạt
        p.life -= 1;

        // Reset hạt khi hết tuổi thọ hoặc tràn viền màn hình
        if (p.life <= 0 || p.x > canvas.width + 20 || p.x < -20 || p.y > canvas.height + 20 || p.y < -20) {
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
          p.life = p.maxLife; // Tái sinh
        }
      });

      if (layer === 'precipitation') {
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', setSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [map, layer, activeLayers]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-[9999]"
      style={{ display: activeLayers.includes(layer) ? 'block' : 'none' }}
    />
  );
}