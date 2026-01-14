
import React from 'react';
import { MockupSettings } from '../types';

interface Agenda3DProps {
  settings: MockupSettings;
}

const Agenda3D: React.FC<Agenda3DProps> = ({ settings }) => {
  const { frontCover, backCover, ringColor, spineColor, isFlipped, angle } = settings;

  const ringColors = {
    silver: 'from-slate-200 via-slate-400 to-slate-200',
    gold: 'from-amber-100 via-amber-400 to-amber-100',
    black: 'from-slate-800 via-slate-950 to-slate-800',
    copper: 'from-orange-200 via-orange-500 to-orange-200',
  };

  const currentRingColor = ringColors[ringColor as keyof typeof ringColors] || ringColors.silver;

  return (
    <div 
      className="perspective-1000 w-full h-full flex items-center justify-center transition-transform duration-700 animate-float"
      style={{ transform: `rotateY(${angle}deg)` }}
    >
      <div className={`relative w-[600px] h-[420px] preserve-3d transition-transform duration-1000 flex ${isFlipped ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Left Page (Back Cover Spread) */}
        <div className="relative w-1/2 h-full bg-white rounded-l-2xl shadow-2xl overflow-hidden border-r border-slate-200">
           {/* Cover Content */}
           <div className="absolute inset-0">
             {isFlipped ? (
                <img src={frontCover || ''} alt="Front" className="w-full h-full object-cover scale-x-[-1]" />
             ) : (
                <img src={backCover || ''} alt="Back" className="w-full h-full object-cover" />
             )}
             <div className="absolute inset-0 bg-black/5"></div>
           </div>
           
           {/* Inner page effect */}
           <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/10 to-transparent"></div>
        </div>

        {/* Spine / Rings */}
        <div className="z-10 absolute left-1/2 -translate-x-1/2 h-[95%] top-[2.5%] flex flex-col justify-around py-4">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className={`w-6 h-2 rounded-full bg-gradient-to-r ${currentRingColor} shadow-md -mx-1 border border-white/20`}
            ></div>
          ))}
        </div>

        {/* Right Page (Front Cover Spread) */}
        <div className="relative w-1/2 h-full bg-white rounded-r-2xl shadow-2xl overflow-hidden">
           {/* Cover Content */}
           <div className="absolute inset-0">
             {isFlipped ? (
                <img src={backCover || ''} alt="Back" className="w-full h-full object-cover scale-x-[-1]" />
             ) : (
                <img src={frontCover || ''} alt="Front" className="w-full h-full object-cover" />
             )}
             <div className="absolute inset-0 bg-black/5"></div>
           </div>

           {/* Shine overlay */}
           <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none"></div>
           
           {/* Inner page effect */}
           <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent"></div>
        </div>

        {/* Side Shadow */}
        <div className="absolute -bottom-8 left-10 right-10 h-12 bg-black/20 blur-2xl -z-10 rounded-[100%]"></div>
      </div>
    </div>
  );
};

export default Agenda3D;
