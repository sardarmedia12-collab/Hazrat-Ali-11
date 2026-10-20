import React from 'react';

export const FloatingCubes: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Background soft ambient luxury lighting on pure white */}
      <div className="absolute top-[-10%] left-[25%] w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-[140px]" />
      <div className="absolute top-[35%] right-[-5%] w-[650px] h-[650px] bg-blue-50/70 rounded-full blur-[150px]" />
      <div className="absolute bottom-[5%] left-[5%] w-[500px] h-[500px] bg-slate-100/70 rounded-full blur-[130px]" />

      {/* Floating 3D Crystalline Glass Isometric Cube 1 - Top Right */}
      <div className="absolute top-12 right-12 w-20 h-20 animate-float-slow opacity-65">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(15,23,42,0.06)]">
          {/* Top Face */}
          <polygon points="50,15 85,32 50,50 15,32" fill="rgba(241, 245, 249, 0.85)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
          {/* Right Face */}
          <polygon points="85,32 85,72 50,90 50,50" fill="rgba(226, 232, 240, 0.75)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
          {/* Left Face */}
          <polygon points="15,32 50,50 50,90 15,72" fill="rgba(203, 213, 225, 0.65)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Floating 3D Glass Isometric Cube 2 - Upper Left */}
      <div className="absolute top-48 left-8 w-16 h-16 animate-float-reverse opacity-55">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_8px_16px_rgba(15,23,42,0.05)]">
          <polygon points="50,15 85,32 50,50 15,32" fill="rgba(240, 249, 255, 0.85)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
          <polygon points="85,32 85,72 50,90 50,50" fill="rgba(224, 242, 254, 0.75)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
          <polygon points="15,32 50,50 50,90 15,72" fill="rgba(186, 230, 253, 0.65)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Floating Cube 3 - Middle Left margin */}
      <div className="absolute top-[48%] left-4 w-14 h-14 animate-float-slow opacity-50">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_6px_14px_rgba(15,23,42,0.04)]">
          <polygon points="50,18 80,33 50,48 20,33" fill="rgba(248, 250, 252, 0.85)" stroke="rgba(203, 213, 225, 0.8)" strokeWidth="1" />
          <polygon points="80,33 80,68 50,83 50,48" fill="rgba(241, 245, 249, 0.75)" stroke="rgba(203, 213, 225, 0.8)" strokeWidth="1" />
          <polygon points="20,33 50,48 50,83 20,68" fill="rgba(226, 232, 240, 0.65)" stroke="rgba(203, 213, 225, 0.8)" strokeWidth="1" />
        </svg>
      </div>

      {/* Floating Cube 4 - Mid-Right Margin */}
      <div className="absolute top-[55%] right-6 w-16 h-16 animate-float-reverse opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
          <polygon points="50,15 85,32 50,50 15,32" fill="rgba(241, 245, 249, 0.85)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
          <polygon points="85,32 85,72 50,90 50,50" fill="rgba(226, 232, 240, 0.75)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
          <polygon points="15,32 50,50 50,90 15,72" fill="rgba(203, 213, 225, 0.65)" stroke="rgba(148, 163, 184, 0.6)" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Floating Cube 5 - Bottom Left */}
      <div className="absolute bottom-28 left-12 w-18 h-18 animate-float-slow opacity-55">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_8px_16px_rgba(15,23,42,0.05)]">
          <polygon points="50,15 85,32 50,50 15,32" fill="rgba(240, 249, 255, 0.85)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
          <polygon points="85,32 85,72 50,90 50,50" fill="rgba(224, 242, 254, 0.75)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
          <polygon points="15,32 50,50 50,90 15,72" fill="rgba(186, 230, 253, 0.65)" stroke="rgba(186, 230, 253, 0.8)" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Subtle Grid Lines overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035]" 
        style={{
          backgroundImage: `linear-gradient(rgba(15,23,42,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.4) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }}
      />
    </div>
  );
};
