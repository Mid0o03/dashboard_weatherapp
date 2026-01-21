import React, { useState } from 'react';
import { GlassPanel } from './GlassPanel';

export const Dock: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', icon: 'home' },
    { id: 'map', icon: 'map' },
    { id: 'analytics', icon: 'analytics' },
    { id: 'separator' },
    { id: 'settings', icon: 'settings' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <GlassPanel className="flex items-center gap-2 rounded-full p-2 px-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10">
        {navItems.map((item, idx) => {
          if (item.id === 'separator') {
             return <div key="sep" className="h-6 w-px bg-white/10 mx-1"></div>;
          }

          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                flex flex-col items-center justify-center h-12 w-12 rounded-full transition-all duration-300 hover:scale-110
                ${isActive 
                  ? 'bg-primary text-background-dark shadow-[0_0_15px_rgba(54,226,123,0.4)]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
                }
              `}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
            </button>
          );
        })}
      </GlassPanel>
    </nav>
  );
};