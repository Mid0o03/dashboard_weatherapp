import React from 'react';
import { GlassPanel } from './GlassPanel';
import { HourlyForecast } from '../types';

interface MainWeatherProps {
  currentTemp: number;
  condition: string;
  high: number;
  low: number;
  hourly: HourlyForecast[];
}

export const MainWeather: React.FC<MainWeatherProps> = ({ currentTemp, condition, high, low, hourly }) => {
  return (
    <GlassPanel className="w-full h-full rounded-[2.5rem] p-8 md:p-12 min-h-[400px] flex flex-col justify-between overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none -mt-20 -mr-20 z-0"></div>

      {/* Top Section */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur-md border border-white/5 w-fit">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
            Live Update
          </span>
          <h2 className="mt-4 text-7xl md:text-8xl font-thin tracking-tighter text-white">{currentTemp}°</h2>
          <p className="text-lg md:text-xl font-light text-white/60">{condition}</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="material-symbols-outlined text-white/90 text-[64px] md:text-[80px]">partly_cloudy_day</span>
        </div>
      </div>

      {/* Bottom Section: Hourly Chart */}
      <div className="mt-auto pt-12 relative z-10">
        <div className="flex items-end justify-between gap-2 md:gap-4 w-full">
          {hourly.map((hour, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 ${hour.isNow ? 'group' : 'opacity-60 hover:opacity-100'}`}
            >
              <span className={`text-xs font-medium ${hour.isNow ? 'text-primary' : 'text-white/70'}`}>
                {hour.time}
              </span>
              
              <div className={`h-24 w-10 md:w-12 rounded-full border border-white/10 relative overflow-hidden transition-colors ${hour.isNow ? 'bg-white/5 group-hover:bg-white/10' : 'bg-white/5'}`}>
                {/* Visual bar fill based on fake logic relative to height for demo */}
                 <div 
                   className={`absolute bottom-0 w-full rounded-b-full transition-all duration-500 ${hour.isNow ? 'bg-primary/80 shadow-[0_0_15px_#36e27b]' : 'bg-white/20'}`}
                   style={{ height: `${Math.min(100, Math.max(20, (hour.temp - 50) * 3))}%` }}
                 ></div>
              </div>
              
              <span className="text-sm font-medium">{hour.temp}°</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-between border-t border-white/10 pt-4 text-sm text-white/50">
          <span>High: {high}°</span>
          <span>Low: {low}°</span>
        </div>
      </div>
    </GlassPanel>
  );
};