import React from 'react';
import { GlassPanel } from './GlassPanel';

export const RadarMap: React.FC = () => {
  return (
    <GlassPanel 
      className="w-full h-48 rounded-[2rem] overflow-hidden relative group cursor-pointer hidden md:block"
      hoverEffect
    >
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDKry7t2uNqpSlUn_7lEmEqMVCB3lJFcjsFUm9Tom1VRgaumri0AKcJ8IZqpHPh0LCwpJTC5EYZAneyueOg0DyTvSra3x7wmchi0pGBG7f21l0hSIa3yfKMAdu4ti_DCESZdQGGW45cW05y12RyIjkwp3WClg0VXx47WEPID7RALqi9l-lxWntMFDJsKGOJdI3j9GLlXgEpJ-Wc6U_qmsc2DrS88-wZOlE5X_HEEpgHb8SvoGvw1ylQN6m5JgNOUsGX5dB0QrFa92w')" }}
        aria-label="Precipitation Radar Map"
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent pointer-events-none"></div>
      
      <div className="absolute bottom-6 left-8 flex items-center justify-between w-[calc(100%-4rem)] z-10">
        <div>
          <h3 className="text-lg font-medium text-white">Precipitation Radar</h3>
          <p className="text-sm text-white/60">No rain expected in the next 3 hours</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-primary group-hover:text-black transition-colors">
          <span className="material-symbols-outlined">arrow_outward</span>
        </div>
      </div>
    </GlassPanel>
  );
};