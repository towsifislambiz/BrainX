import React from 'react';

export const RadarTicks: React.FC = () => {
  const ticks = [];
  for (let a = 0; a < 360; a += 2) {
    const rad = (a * Math.PI) / 180;
    const cx = 400;
    const cy = 400;
    const r1 = 345;
    const r2 = 360;
    const x1 = cx + r1 * Math.cos(rad);
    const y1 = cy + r1 * Math.sin(rad);
    const x2 = cx + r2 * Math.cos(rad);
    const y2 = cy + r2 * Math.sin(rad);
    const isMajor = Math.floor(a) % 10 === 0;
    
    ticks.push(
      <line
        key={a}
        x1={x1.toFixed(1)}
        y1={y1.toFixed(1)}
        x2={x2.toFixed(1)}
        y2={y2.toFixed(1)}
        stroke="#FFFFFF"
        strokeOpacity={isMajor ? 0.65 : 0.28}
        strokeWidth={isMajor ? 1.5 : 1}
      />
    );
  }

  return (
    <svg viewBox="0 0 800 800" className="w-full h-full pointer-events-none select-none">
      {ticks}
    </svg>
  );
};

export const GaugeTicks: React.FC = () => {
  const ticks = [];
  const total = 44;
  for (let i = 0; i <= total; i++) {
    // Semi-circle arc from 195 deg to -15 deg
    const angle = 195 - i * (210 / total);
    const rad = (angle * Math.PI) / 180;
    const cx = 120;
    const cy = 105;
    const r1 = 78;
    const r2 = 94;
    const x1 = cx + r1 * Math.cos(rad);
    const y1 = cy - r1 * Math.sin(rad);
    const x2 = cx + r2 * Math.cos(rad);
    const y2 = cy - r2 * Math.sin(rad);
    
    ticks.push(
      <line
        key={i}
        x1={x1.toFixed(1)}
        y1={y1.toFixed(1)}
        x2={x2.toFixed(1)}
        y2={y2.toFixed(1)}
        stroke="#FFFFFF"
        strokeOpacity={0.88}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    );
  }

  return (
    <svg viewBox="0 0 240 120" className="w-full h-full select-none">
      {ticks}
    </svg>
  );
};

export const DualSineWave: React.FC = () => {
  return (
    <svg className="w-full h-14 overflow-visible" viewBox="0 0 190 55" fill="none">
      {/* Secondary Lower Faint Wave */}
      <path
        d="M 0,38 Q 30,22 65,42 T 135,32 T 190,44"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Primary Top Wave */}
      <path
        d="M 0,32 Q 35,46 72,18 T 142,24 T 190,12"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.95"
      />
      {/* Glowing Control Dots on Primary Peaks */}
      <circle cx="72" cy="18" r="4.5" fill="#FFFFFF" fillOpacity="0.4" />
      <circle cx="72" cy="18" r="2.8" fill="#FFFFFF" />
      <circle cx="142" cy="24" r="4.5" fill="#FFFFFF" fillOpacity="0.4" />
      <circle cx="142" cy="24" r="2.8" fill="#FFFFFF" />
    </svg>
  );
};

export const BrainXLogoMark: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none">
    {/* Outer Specular Glass Ring */}
    <circle cx="20" cy="20" r="18" fill="url(#brainx-grad)" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.95" />
    
    {/* Intersecting Brain X Neural Paths */}
    <path d="M13 13 L27 27" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M27 13 L13 27" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    
    {/* Brain Hemisphere Arcs */}
    <path d="M12 16 C 9 18, 9 22, 12 24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 16 C 31 18, 31 22, 28 24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    
    {/* Center Glowing Core Dot */}
    <circle cx="20" cy="20" r="3.5" fill="#FFFFFF" />
    <circle cx="20" cy="20" r="1.8" fill="#182848" />

    <defs>
      <linearGradient id="brainx-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B2CCEC" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#4A75B3" stopOpacity="0.75" />
      </linearGradient>
    </defs>
  </svg>
);

export const BrainButtonIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 3a3.5 3.5 0 0 0-3.5 3.5c0 .32.04.64.13.94A4.5 4.5 0 0 0 3 11c0 1.8 1.1 3.3 2.67 3.94A4 4 0 0 0 9.5 21c.7 0 1.36-.17 1.95-.48.17-.09.35-.19.55-.29.2.1.38.2.55.29.59.31 1.25.48 1.95.48a4 4 0 0 0 3.83-6.06A4.5 4.5 0 0 0 21 11a4.5 4.5 0 0 0-3.13-4.06c.09-.3.13-.62.13-.94A3.5 3.5 0 0 0 14.5 3c-1.3 0-2.4.7-3 1.73A3.48 3.48 0 0 0 9.5 3z" />
    <path d="M12 4.5v15" />
    <path d="M8.5 8c1 .8 2 1.2 3.5 1.2" />
    <path d="M15.5 8c-1 .8-2 1.2-3.5 1.2" />
    <path d="M6.5 12.5c1.5 0 3 .5 4 1.8" />
    <path d="M17.5 12.5c-1.5 0-3 .5-4 1.8" />
    <path d="M8 17c1.2 0 2.3-.4 3.2-1.2" />
    <path d="M16 17c-1.2 0-2.3-.4-3.2-1.2" />
  </svg>
);

export const BrainOutlineIcon = BrainButtonIcon;

export const MaskIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="7" width="18" height="10" rx="4" />
    <path d="M7 12h10" />
  </svg>
);

export const FlameIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.25c2.31 0 4.398.94 5.9 2.464 1.5 1.524 2.1 3.612 2.1 5.922 0 4.556-3.694 8.25-8 8.25s-8-3.694-8-8.25c0-2.31.6-4.398 2.1-5.922C7.602 3.19 9.69 2.25 12 2.25z" />
    <path d="M12 12a3 3 0 0 0-3 3c0 1.657 1.343 3 3 3s3-1.343 3-3a3 3 0 0 0-3-3z" />
  </svg>
);

export const BrainThumbnail: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => {
  return (
    <img src="/assets/brain_thumbnail.svg" className={className} alt="3D Brain Thumbnail" />
  );
};

export const Brain3DIcon = BrainButtonIcon;

export const BrainUpgraded3D: React.FC<{ className?: string }> = ({ className = "w-14 h-14" }) => {
  return (
    <img src="/assets/brain_upgraded_3d.png" className={className} alt="3D Porcelain Brain Sculpture" />
  );
};
