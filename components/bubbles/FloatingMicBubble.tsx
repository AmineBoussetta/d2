import React from 'react';
import { Mic } from 'lucide-react';
import { BubbleProps } from '../../types';

const FloatingMicBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative w-[80px] h-[80px] flex justify-center items-center cursor-pointer" onClick={onClick}>
      {/* Ripples */}
      <div className="absolute w-full h-full rounded-full border border-brand-cyan opacity-0 animate-ripple z-0"></div>
      <div className="absolute w-full h-full rounded-full border border-brand-cyan opacity-0 animate-ripple z-0" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Main Circle */}
      <div className="w-[60px] h-[60px] bg-gradient-to-br from-brand-cyan to-brand-blue rounded-full flex justify-center items-center text-white shadow-[0_10px_20px_rgba(0,123,255,0.4)] z-10 animate-levitate hover:shadow-[0_15px_30px_rgba(0,229,255,0.6)] transition-shadow">
        <Mic className="w-6 h-6" />
      </div>
      
      {/* Label */}
      <div className="absolute -bottom-6 bg-white/90 backdrop-blur text-brand-blue text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm">
        CALL AI
      </div>
    </div>
  );
};

export default FloatingMicBubble;