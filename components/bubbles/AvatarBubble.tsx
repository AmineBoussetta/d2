import React from 'react';
import { BubbleProps } from '../../types';

const AvatarBubble: React.FC<BubbleProps> = ({ onClick }) => {
  return (
    <div className="relative group cursor-pointer" onClick={onClick}>
       {/* Speech Bubble */}
      <div className="absolute -top-10 -right-6 bg-white px-4 py-2 rounded-tl-2xl rounded-tr-2xl rounded-br-0 rounded-bl-2xl text-xs font-bold text-gray-800 shadow-md whitespace-nowrap animate-bounce-subtle z-20">
        Hi! Need an appointment?
      </div>

      <div className="w-[75px] h-[75px] rounded-full relative bg-white shadow-2xl border-4 border-white overflow-hidden hover:-translate-y-1 hover:scale-105 transition-all duration-300">
        <img 
          src="https://cdn3d.iconscout.com/3d/premium/thumb/female-customer-support-3d-illustration-download-in-png-blend-fbx-gltf-file-formats--call-center-service-representative-avatar-pack-people-illustrations-4715124.png" 
          alt="AI Agent" 
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Online Status */}
      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse shadow-sm z-10"></div>
    </div>
  );
};

export default AvatarBubble;