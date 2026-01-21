import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ 
  children, 
  className = "", 
  hoverEffect = false,
  onClick
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl
        transition-all duration-300 ease-in-out
        ${hoverEffect ? 'hover:border-primary/30 hover:shadow-[0_0_30px_rgba(54,226,123,0.1)] cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};