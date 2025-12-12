import React from 'react';
import { Sparkles } from 'lucide-react'; // Using Sparkles as abstract tooth/cleanliness representation if needed, but will draw a simple SVG tooth
import { BubbleProps } from '../../types';

const HoloToothBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative group cursor-pointer" onClick={onClick}>
      
      {/* Main Glass Sphere */}
      <div className="w-[74px] h-[74px] rounded-full bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_8px_32px_rgba(0,229,255,0.3)] transition-shadow duration-300">
        
        {/* Grid Background Effect */}
        <div className="absolute inset-0 opacity-20" 
             style={{ 
                 backgroundImage: 'radial-gradient(#00e5ff 1px, transparent 1px)', 
                 backgroundSize: '8px 8px' 
             }}>
        </div>

        {/* The Holographic Element (Tooth) */}
        <div className="relative z-10 text-brand-cyan drop-shadow-[0_0_5px_rgba(0,229,255,0.8)] opacity-90">
             {/* Custom SVG Tooth */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.2 7h15.6c1.9 0 3.2 1.8 2.6 3.6l-2.6 7.8c-.8 2.4-3.6 3.6-6.1 2.6l-1.7-.7-1.7.7c-2.5 1-5.3-.2-6.1-2.6L1.6 10.6C1 8.8 2.3 7 4.2 7z" />
                <path d="M8 7V3h8v4" />
            </svg>
        </div>

        {/* Scanning Line Animation */}
        <div className="absolute left-0 right-0 h-[2px] bg-white shadow-[0_0_10px_white] animate-scan z-20"></div>

        {/* Reflection */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full pointer-events-none"></div>
      </div>
      
       {/* Tech Ring */}
       <div className="absolute -inset-1 border border-brand-cyan/30 rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-spin-slow border-dashed"></div>

    </div>
  );
};

export default HoloToothBubble;