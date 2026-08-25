import React from 'react';
import { GaugeTicks, DualSineWave, MaskIcon, FlameIcon, BrainThumbnail } from './SVGAssets';

export const FloatingCards: React.FC = () => {
  return (
    <div className="col-span-12 lg:col-span-7 relative h-full min-h-[540px] select-none pointer-events-none">
      
      {/* 1. Top Right Floating Active Learners Card */}
      <div className="pointer-events-auto absolute top-6 right-4 sm:right-6 glass-card-learners px-5 py-3 flex items-center gap-4 z-30">
        {/* 5 Overlapping Round Avatars */}
        <div className="flex -space-x-2.5 overflow-hidden">
          <img
            className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Learner 1"
          />
          <img
            className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover"
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
            alt="Learner 2"
          />
          <img
            className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
            alt="Learner 3"
          />
          <img
            className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover"
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
            alt="Learner 4"
          />
          <img
            className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover"
            src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80"
            alt="Learner 5"
          />
        </div>
        <div>
          <p className="text-sm font-black text-white leading-none">544+</p>
          <p className="text-[11px] font-semibold text-white/80 mt-0.5">Active Learners</p>
        </div>
      </div>

      {/* 2. Bottom Left Glass Card (Neural Insights) */}
      <div className="pointer-events-auto absolute bottom-8 left-2 sm:left-4 glass-card-insights p-5 w-[265px] z-20">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/40 flex items-center justify-center p-1.5 shadow-sm">
            <BrainThumbnail className="w-full h-full object-contain" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-white/70 uppercase tracking-widest leading-none">Neural</p>
            <h4 className="text-lg font-extrabold text-white leading-tight mt-0.5">Insights</h4>
          </div>
        </div>

        {/* Dual Sine Wave Curve with Glowing Control Dots */}
        <div className="w-full h-14 relative flex items-center pt-1">
          <DualSineWave />
        </div>
      </div>

      {/* 3. Bottom Right Glass Card (Sessions Tracked - Moved Higher & Shifted Further Right as Requested) */}
      <div className="pointer-events-auto absolute bottom-20 lg:bottom-24 right-[-10px] sm:right-[-20px] lg:right-[-35px] glass-card-sessions p-6 w-[315px] z-20 space-y-4">
        
        {/* Arc Gauge Display with Centered Number */}
        <div className="relative flex flex-col items-center justify-center pt-1">
          <div className="w-56 h-28 flex items-center justify-center">
            <GaugeTicks />
          </div>

          {/* Central Gauge Number */}
          <div className="absolute bottom-0 text-center">
            <h3 className="text-3xl font-black text-white leading-none tracking-tight">345</h3>
            <p className="text-[11px] font-semibold text-white/80 mt-1">sessions tracked</p>
          </div>
        </div>

        {/* Two Nested Glass Stat Sub-Cards */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {/* Stat 1: 24K data points */}
          <div className="glass-stat-subcard p-3">
            <div className="w-5 h-5 mb-1.5 text-white">
              <MaskIcon className="w-4 h-4 text-white" />
            </div>
            <p className="text-base font-extrabold text-white leading-none">24K</p>
            <p className="text-[10px] font-medium text-white/80 mt-1">data points</p>
          </div>

          {/* Stat 2: 1.33 avg score */}
          <div className="glass-stat-subcard p-3">
            <div className="w-5 h-5 mb-1.5 text-white">
              <FlameIcon className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-baseline gap-1">
              <p className="text-base font-extrabold text-white leading-none">1.33</p>
              <span className="text-[11px] font-bold text-emerald-400">↗</span>
            </div>
            <p className="text-[10px] font-medium text-white/80 mt-1">avg score</p>
          </div>
        </div>

      </div>

    </div>
  );
};
