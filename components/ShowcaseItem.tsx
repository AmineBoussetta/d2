import React from 'react';
import { DesignShowcaseProps } from '../types';

const ShowcaseItem: React.FC<DesignShowcaseProps> = ({ title, description, component }) => {
  return (
    <div className="flex flex-col items-center gap-6 p-4 rounded-2xl transition-colors duration-300 hover:bg-white/10 group">
      <div className="h-24 flex items-center justify-center w-full">
        {component}
      </div>
      <div className="text-center max-w-[140px]">
        <h3 className="text-white font-bold text-sm tracking-wide mb-1 uppercase opacity-90">{title}</h3>
        <p className="text-white/60 text-[10px] leading-tight">{description}</p>
      </div>
    </div>
  );
};

export default ShowcaseItem;