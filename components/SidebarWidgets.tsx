import React from 'react';
import { GlassPanel } from './GlassPanel';

interface SidebarWidgetsProps {
  stats: {
    humidity: number;
    dewPoint: number;
    windSpeed: number;
    windDirection: string;
    uvIndex: number;
    uvLevel: string;
  };
}

export const SidebarWidgets: React.FC<SidebarWidgetsProps> = ({ stats }) => {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Humidity */}
      <GlassPanel className="flex-1 rounded-[2rem] p-6 relative overflow-hidden group min-h-[160px]" hoverEffect>
        <div className="absolute right-[-20px] top-[-20px] h-24 w-24 rounded-full bg-blue-500/20 blur-[40px] group-hover:bg-blue-500/30 transition-colors pointer-events-none"></div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <span className="text-white/60 text-sm font-medium uppercase tracking-wider">Humidity</span>
          <span className="material-symbols-outlined text-blue-400">water_drop</span>
        </div>
        <div className="flex items-end gap-2 relative z-10">
          <span className="text-4xl font-light text-white">{stats.humidity}</span>
          <span className="text-xl text-white/50 mb-1">%</span>
        </div>
        <div className="mt-4 w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative z-10">
          <div 
            className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
            style={{ width: `${stats.humidity}%` }}
          ></div>
        </div>
        <p className="mt-2 text-xs text-white/40 relative z-10">Dew point is {stats.dewPoint}°</p>
      </GlassPanel>

      {/* Wind */}
      <GlassPanel className="flex-1 rounded-[2rem] p-6 relative overflow-hidden group min-h-[160px]" hoverEffect>
        <div className="absolute right-[-20px] top-[-20px] h-24 w-24 rounded-full bg-emerald-500/20 blur-[40px] group-hover:bg-emerald-500/30 transition-colors pointer-events-none"></div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <span className="text-white/60 text-sm font-medium uppercase tracking-wider">Wind</span>
          <span className="material-symbols-outlined text-emerald-400">air</span>
        </div>
        <div className="flex items-end gap-2 relative z-10">
          <span className="text-4xl font-light text-white">{stats.windSpeed}</span>
          <span className="text-xl text-white/50 mb-1">mph</span>
        </div>
        <div className="flex items-center gap-2 mt-4 relative z-10">
          <div className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
            <span 
              className="material-symbols-outlined text-white/80" 
              style={{ fontSize: '16px', transform: 'rotate(-45deg)' }}
            >
              navigation
            </span>
          </div>
          <span className="text-sm text-white/80">{stats.windDirection}</span>
        </div>
      </GlassPanel>

      {/* UV Index */}
      <GlassPanel className="flex-1 rounded-[2rem] p-6 relative overflow-hidden group min-h-[160px]" hoverEffect>
        <div className="absolute right-[-20px] top-[-20px] h-24 w-24 rounded-full bg-orange-500/20 blur-[40px] group-hover:bg-orange-500/30 transition-colors pointer-events-none"></div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <span className="text-white/60 text-sm font-medium uppercase tracking-wider">UV Index</span>
          <span className="material-symbols-outlined text-orange-400">sunny</span>
        </div>
        <div className="flex items-end gap-2 relative z-10">
          <span className="text-4xl font-light text-white">{stats.uvIndex}</span>
          <span className="text-xl text-white/50 mb-1">{stats.uvLevel}</span>
        </div>
        <div className="mt-4 flex gap-1 h-1.5 w-full relative z-10">
            {[1, 2, 3, 4, 5].map((level) => {
                // Determine color based on index
                let colorClass = "bg-gray-500";
                if(level === 1) colorClass = "bg-green-500";
                if(level === 2) colorClass = "bg-yellow-500";
                if(level === 3) colorClass = "bg-orange-500";
                if(level === 4) colorClass = "bg-red-500";
                if(level === 5) colorClass = "bg-purple-500";
                
                const isActive = Math.ceil(stats.uvIndex / 2) === level;
                const isPast = Math.ceil(stats.uvIndex / 2) > level;

                return (
                    <div 
                        key={level} 
                        className={`flex-1 rounded-full ${colorClass} ${isActive ? 'shadow-[0_0_10px_rgba(249,115,22,0.8)] opacity-100' : isPast ? 'opacity-40' : 'opacity-20'}`}
                    ></div>
                )
            })}
        </div>
        <p className="mt-2 text-xs text-white/40 relative z-10">Use sun protection</p>
      </GlassPanel>
    </div>
  );
};