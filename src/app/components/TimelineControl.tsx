import { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Calendar } from 'lucide-react';
import { Slider } from './ui/slider';

interface TimelineControlProps {
  currentTime: Date;
  onTimeChange: (time: Date) => void;
}

export function TimelineControl({ currentTime, onTimeChange }: TimelineControlProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeValue, setTimeValue] = useState(0);

  // Generate timeline (current time + 48 hours in 3-hour increments)
  const maxHours = 48;
  const increment = 3;
  const maxSteps = maxHours / increment;

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setTimeValue((prev) => {
          if (prev >= maxSteps) {
            setIsPlaying(false);
            return 0;
          }
          const newValue = prev + 1;
          const newTime = new Date(Date.now() + newValue * increment * 60 * 60 * 1000);
          onTimeChange(newTime);
          return newValue;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, increment, maxSteps, onTimeChange]);

  const handleSliderChange = (value: number[]) => {
    setTimeValue(value[0]);
    const newTime = new Date(Date.now() + value[0] * increment * 60 * 60 * 1000);
    onTimeChange(newTime);
  };

  const skipBackward = () => {
    const newValue = Math.max(0, timeValue - 1);
    setTimeValue(newValue);
    const newTime = new Date(Date.now() + newValue * increment * 60 * 60 * 1000);
    onTimeChange(newTime);
  };

  const skipForward = () => {
    const newValue = Math.min(maxSteps, timeValue + 1);
    setTimeValue(newValue);
    const newTime = new Date(Date.now() + newValue * increment * 60 * 60 * 1000);
    onTimeChange(newTime);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 z-[1000] bg-[#1e1e2e]/95 backdrop-blur-sm border-t border-white/10">
      <div className="px-6 py-4">
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={skipBackward}
              className="p-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
              disabled={timeValue === 0}
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5" />
              )}
            </button>
            
            <button
              onClick={skipForward}
              className="p-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
              disabled={timeValue === maxSteps}
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1">
            <Slider
              value={[timeValue]}
              onValueChange={handleSliderChange}
              max={maxSteps}
              step={1}
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300 min-w-[180px]">
            <Calendar className="w-4 h-4" />
            <span>{formatTime(currentTime)}</span>
          </div>
        </div>

        {/* Timeline markers */}
        <div className="flex justify-between text-xs text-gray-500 px-1">
          <span>Now</span>
          <span>+12h</span>
          <span>+24h</span>
          <span>+36h</span>
          <span>+48h</span>
        </div>
      </div>
    </div>
  );
}
