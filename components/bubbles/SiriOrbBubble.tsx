import React from 'react';
import { BubbleProps } from '../../types';

const SiriOrbBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative group cursor-pointer" onClick={onClick}>
      {/* Outer Glow */}
      <div className="absolute inset-0 bg-brand-cyan/40 blur-xl rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
      
      {/* The Orb Container */}
      <div className="w-[72px] h-[72px] rounded-full relative overflow-hidden shadow-inner bg-black/80 ring-1 ring-white/10 isolate">
        
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0deg,#00e5ff_90deg,transparent_180deg,#007bff_270deg,transparent_360deg)] animate-spin-slow opacity-80 blur-lg"></div>
        <div className="absolute inset-[-50%] bg-[conic-gradient(from_180deg,transparent_0deg,#9333ea_90deg,transparent_180deg,#00e5ff_270deg,transparent_360deg)] animate-spin opacity-80 blur-md mix-blend-screen" style={{ animationDuration: '3s', animationDirection: 'reverse' }}></div>

        {/* Core */}
        <div className="absolute inset-1 bg-black/40 rounded-full backdrop-blur-[2px] z-10 flex items-center justify-center">
            {/* Inner tiny glint */}
            <div className="w-10 h-10 bg-gradient-to-tr from-white/10 to-transparent rounded-full"></div>
        </div>
      </div>

       {/* Floating Label */}
       <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-[-8px]">
        <div className="px-3 py-1 bg-black/70 backdrop-blur border border-brand-cyan/30 text-brand-cyan text-xs font-bold rounded-full tracking-wider">
            SALLY
        </div>
      </div>
    </div>
  );
};

export default SiriOrbBubble;