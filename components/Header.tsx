import React from 'react';
import { GlassPanel } from './GlassPanel';

export const Header: React.FC = () => {
  return (
    <header class="relative z-10 w-full max-w-5xl mx-auto pt-4 mb-6 px-4 md:px-0">
      <GlassPanel className="flex items-center justify-between rounded-full px-4 py-3 md:px-6">
        {/* Location Info */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
            <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold tracking-wide text-white/90 whitespace-nowrap">San Francisco, CA</h1>
            <p className="text-xs font-light text-white/50">Wednesday, 14 Oct</p>
          </div>
        </div>

        {/* Search Bar - Hidden on very small screens, visible on md+ */}
        <div className="hidden sm:flex flex-1 max-w-xs mx-4 lg:mx-8">
          <label className="relative w-full group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="material-symbols-outlined text-white/40 group-focus-within:text-primary transition-colors text-[20px]">search</span>
            </span>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="Search city..." 
            />
          </label>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-4 shrink-0">
           <div 
             className="h-10 w-10 rounded-full bg-cover bg-center border border-white/20 shadow-inner" 
             style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAF6ep6y_M0Du9c9oYgXAML2RYVaiXpwBMsRWb2YggYiVdsiuHy4X65WyZzDIkQFUiy24gc8nKfFei63aPZ-cUVh0crGspIoz3u6OCVOtTq5Vg8rr0hmaTYMYf2nomVOiNRU5o9zINh97DEy8lJdk5wqaCWHmUPC-FOWrBWdOfy4opMrIol9XMyYxMNFY-03_HZz4cTogRT0uE9TRBUJ3cBL6ooiLvkWqukRREH3GMGPacjommGoKF5pqkeEccLZh1cg6KUh1yB1Y4')" }}
             aria-label="User Profile"
           ></div>
        </div>
      </GlassPanel>
    </header>
  );
};