import React from 'react';
import { BubbleProps } from '../../types';

const LivingAudioBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative group" onClick={onClick}>
      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white px-3 py-2 rounded-xl text-xs font-bold text-gray-800 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Tap to Speak
        {/* Little triangle pointer */}
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45" />
      </div>

      {/* Main Bubble */}
      <div 
        className="w-[70px] h-[70px] bg-gray-900/85 backdrop-blur-md border border-white/20 shadow-2xl flex justify-center items-center cursor-pointer hover:scale-110 transition-transform duration-300 animate-morph"
        style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
      >
        <div className="flex items-center justify-center gap-1 h-[25px]">
          <div className="w-1 bg-brand-cyan rounded-full animate-sound-bar shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ height: '10px', animationDelay: '0s' }}></div>
          <div className="w-1 bg-brand-cyan rounded-full animate-sound-bar shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ height: '18px', animationDelay: '0.1s' }}></div>
          <div className="w-1 bg-brand-cyan rounded-full animate-sound-bar shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ height: '14px', animationDelay: '0.2s' }}></div>
          <div className="w-1 bg-brand-cyan rounded-full animate-sound-bar shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ height: '8px', animationDelay: '0.3s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LivingAudioBubble;