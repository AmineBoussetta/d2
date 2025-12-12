import React, { useState } from 'react';
import LivingAudioBubble from './components/bubbles/LivingAudioBubble';
import AvatarBubble from './components/bubbles/AvatarBubble';
import FloatingMicBubble from './components/bubbles/FloatingMicBubble';
import SiriOrbBubble from './components/bubbles/SiriOrbBubble';
import HoloToothBubble from './components/bubbles/HoloToothBubble';
import ActiveCallBubble from './components/bubbles/ActiveCallBubble';
import ShowcaseItem from './components/ShowcaseItem';
import { X } from 'lucide-react';

export default function App() {
  const [activePopup, setActivePopup] = useState<string | null>(null);

  const handleBubbleClick = (designName: string) => {
    setActivePopup(designName);
  };

  const closePopup = () => setActivePopup(null);

  return (
    <div className="relative w-screen h-screen overflow-hidden font-sans">
      
      {/* BACKGROUND - using the image from the request */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ 
            backgroundImage: "url('https://files.oaiusercontent.com/file-A1Xw4y1j19Fq85w17w58K1xK?se=2025-12-19T22%3A11%3A20Z&sp=r&sv=2021-08-06&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D42e47e27-5843-4f94-b258-009c9162985b.webp&sig=G06PqYfQ2y27/7Zt8O%2B61s0e%2Bu%2BxQ2cCP1lVzV3l%2BxA%3D')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/30 backdrop-blur-[2px]"></div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="relative z-10 w-full h-full flex flex-col">
        
        {/* Header */}
        <header className="p-8 text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">
                Sally AI <span className="text-brand-cyan">Bubble Concepts</span>
            </h1>
            <p className="text-white/80 text-sm md:text-base font-light">
                Click any bubble to simulate the AI call interaction
            </p>
        </header>

        {/* GRID OF DESIGNS */}
        <div className="flex-1 flex items-center justify-center p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 w-full max-w-7xl bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl overflow-y-auto">
                
                {/* 1. The Living Audio */}
                <ShowcaseItem 
                    title="Design 1: Morph"
                    description="Abstract, subtle glassmorphism with audio reactive bars."
                    component={<LivingAudioBubble onClick={() => handleBubbleClick("The Living Audio")} />}
                />

                {/* 2. The 3D Avatar */}
                <ShowcaseItem 
                    title="Design 2: Persona"
                    description="Friendly 3D avatar that feels like a real receptionist."
                    component={<AvatarBubble onClick={() => handleBubbleClick("The 3D Persona")} />}
                />

                {/* 3. The Literal Mic */}
                <ShowcaseItem 
                    title="Design 3: Literal"
                    description="Functional, high-contrast microphone with ripple effects."
                    component={<FloatingMicBubble onClick={() => handleBubbleClick("The Literal Mic")} />}
                />

                {/* 4. The Siri Orb (NEW) */}
                <ShowcaseItem 
                    title="Design 4: Nebula"
                    description="High-tech, glowing orb suggesting advanced AI intelligence."
                    component={<SiriOrbBubble onClick={() => handleBubbleClick("The Nebula Orb")} />}
                />

                {/* 5. The Holo Tooth (NEW) */}
                <ShowcaseItem 
                    title="Design 5: Clinical"
                    description="Futuristic holographic scanner within a glass sphere."
                    component={<HoloToothBubble onClick={() => handleBubbleClick("The Clinical Holo")} />}
                />

                {/* 6. The Active Call (NEW) */}
                <ShowcaseItem 
                    title="Design 6: Urgency"
                    description="An 'Incoming Call' metaphor that demands attention."
                    component={<ActiveCallBubble onClick={() => handleBubbleClick("The Active Call")} />}
                />

            </div>
        </div>
      </div>

      {/* MOCK POPUP MODAL */}
      {activePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden relative transform transition-all scale-100">
                
                {/* Modal Header */}
                <div className="bg-brand-dark p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <h3 className="text-white font-bold">Sally AI Receptionist</h3>
                    </div>
                    <button onClick={closePopup} className="text-white/50 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-8 flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-brand-cyan/10 rounded-full flex items-center justify-center mb-4 text-brand-blue">
                         {/* Dynamic Icon based on selection could go here, staying generic for now */}
                         <div className="animate-bounce text-4xl">👋</div>
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Start Call with AI?</h2>
                    <p className="text-gray-500 text-sm mb-6">
                        You selected the <strong className="text-brand-blue">{activePopup}</strong> design. 
                        Sally is ready to book your appointment.
                    </p>
                    
                    <button className="w-full bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-bold py-3 rounded-xl shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                        Start Conversation
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}