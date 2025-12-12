import React from 'react';
import { Phone } from 'lucide-react';
import { BubbleProps } from '../../types';

const ActiveCallBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative flex items-center justify-center group cursor-pointer" onClick={onClick}>
      
      {/* Outer pulsing ring 1 */}
      <div className="absolute inset-0 bg-brand-cyan rounded-full animate-ping opacity-20"></div>
      
      {/* Outer pulsing ring 2 (delayed) */}
      <div className="absolute inset-[-4px] bg-brand-blue rounded-full opacity-20 animate-pulse"></div>

      {/* Button Body */}
      <div className="w-[68px] h-[68px] bg-gradient-to-tr from-brand-blue to-brand-cyan rounded-full shadow-lg flex items-center justify-center z-10 transition-transform duration-200 group-hover:scale-105 active:scale-95 ring-4 ring-white/20">
        <Phone className="w-7 h-7 text-white fill-current animate-bounce-subtle" />
      </div>

      {/* Connection text */}
      <div className="absolute top-full mt-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
         <span className="flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] font-bold text-brand-dark bg-white/80 px-2 py-0.5 rounded-md tracking-widest uppercase">
            AI Ready
          </span>
      </div>
    </div>
  );
};

export default ActiveCallBubble;