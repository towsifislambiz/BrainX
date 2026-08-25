import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { RadarTicks, DualSineWave, GaugeTicks, MaskIcon, FlameIcon, BrainThumbnail, BrainUpgraded3D } from './components/SVGAssets';
import { Navbar } from './components/Navbar';
import { HeroLeft } from './components/HeroLeft';

export const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Center Visual Entrance
  const brainVisualVariants = {
    hidden: { opacity: 0, y: 65, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.4,
        delay: 0.45,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Floating Card: Active Learners
  const activeLearnersVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.2,
        delay: 0.90,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Floating Card: Neural Insights
  const neuralInsightsVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.15,
        delay: 0.95,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Floating Card: Sessions Tracked
  const sessionsTrackedVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.97 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        delay: 1.15,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Small Data Subcard Variants
  const statSubcardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        delay: 1.35,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Footer Emblem
  const footerVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        delay: 1.30,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#B5CDE5] select-none font-sans">
      
      {/* 1. Fullscreen Video Background */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          className="w-full h-full object-cover object-[62%_center] lg:object-[62%_center] opacity-95 filter contrast-[105%] brightness-[102%]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/assets/video/brain-rotating.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Atmospheric Soft Light Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B5CDE5]/75 via-[#B5CDE5]/30 to-transparent pointer-events-none z-[1]" />

      {/* Giant Subtle Background Watermark on Lower Left */}
      <div className="absolute -bottom-16 left-0 text-[200px] sm:text-[320px] font-black text-white/[0.12] tracking-tighter select-none pointer-events-none z-[1] leading-none">
        A
      </div>

      {/* DESKTOP LAYOUT (lg:block - 1024px and up) */}
      <div className="hidden lg:block">
        {/* Circular Radar Ticks Decoration Ring Centered Exactly on Brain (x: 62%, y: 48%) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={brainVisualVariants}
          className="absolute top-[48%] left-[62%] -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] pointer-events-none z-[2]"
        >
          <RadarTicks />
        </motion.div>

        {/* Center Translucent Red Crystal Glass Play/Pause Sphere (x: 62%, y: 49%) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={brainVisualVariants}
          className="absolute top-[49%] left-[62%] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto"
        >
          <motion.button
            animate={{ y: [0, -6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 7,
              ease: "easeInOut",
            }}
            onClick={togglePlay}
            className="glass-sphere-play w-[110px] h-[110px] rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-108 focus:outline-none"
            aria-label="Toggle Play"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white fill-current" />
            ) : (
              <Play className="w-8 h-8 text-white fill-current translate-x-0.5" />
            )}
          </motion.button>
        </motion.div>

        {/* Floating Card 1: 544+ Active Learners */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={activeLearnersVariants}
          className="pointer-events-auto absolute top-[21%] right-[11%] glass-card-learners px-5 py-2.5 flex items-center gap-3.5 z-30"
        >
          <div className="flex -space-x-2.5 overflow-hidden">
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="1" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="2" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="3" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" alt="4" />
            <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80" alt="5" />
          </div>
          <div>
            <p className="text-sm font-black text-white leading-none">544+</p>
            <p className="text-[11px] font-semibold text-white/80 mt-0.5">Active Learners</p>
          </div>
        </motion.div>

        {/* Floating Card 2: Neural Insights */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={neuralInsightsVariants}
          className="pointer-events-auto absolute bottom-[21%] left-[38%] glass-card-insights p-5 w-[250px] z-20"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/40 flex items-center justify-center p-1.5 shadow-sm">
              <BrainThumbnail className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest leading-none">Neural</p>
              <h4 className="text-base font-extrabold text-white leading-tight mt-0.5">Insights</h4>
            </div>
          </div>
          <div className="w-full h-12 relative flex items-center pt-1">
            <DualSineWave />
          </div>
        </motion.div>

        {/* Floating Card 3: Sessions Tracked */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sessionsTrackedVariants}
          className="pointer-events-auto absolute top-[39%] right-[8%] glass-card-sessions p-6 w-[275px] z-20 space-y-3.5"
        >
          <div className="relative flex flex-col items-center justify-center pt-1">
            <div className="w-48 h-24 flex items-center justify-center">
              <GaugeTicks />
            </div>
            <div className="absolute bottom-0 text-center">
              <h3 className="text-3xl font-black text-white leading-none tracking-tight">345</h3>
              <p className="text-[10px] font-semibold text-white/80 mt-0.5">sessions tracked</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={statSubcardVariants}
              className="glass-stat-subcard p-2.5"
            >
              <div className="w-4 h-4 mb-1 text-white">
                <MaskIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="text-sm font-extrabold text-white leading-none">24K</p>
              <p className="text-[9px] font-medium text-white/80 mt-0.5">data points</p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={statSubcardVariants}
              className="glass-stat-subcard p-2.5"
            >
              <div className="w-4 h-4 mb-1 text-white">
                <FlameIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex items-baseline gap-1">
                <p className="text-sm font-extrabold text-white leading-none">1.33</p>
                <span className="text-[10px] font-bold text-emerald-400">↗</span>
              </div>
              <p className="text-[9px] font-medium text-white/80 mt-0.5">avg score</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Navbar (Desktop) */}
        <Navbar />

        {/* Left Column: Hero Content */}
        <div className="absolute top-[18%] left-[7%] w-[450px] pointer-events-auto z-20">
          <HeroLeft />
        </div>

        {/* Bottom Right Corner Emblem */}
        <motion.footer
          initial="hidden"
          animate="visible"
          variants={footerVariants}
          className="absolute bottom-8 right-10 pointer-events-auto z-20"
        >
          <div className="flex items-start gap-4">
            <div className="text-left flex flex-col justify-start pt-5">
              <p className="text-base sm:text-[17px] font-extrabold tracking-tight text-[#1C2D4B] uppercase leading-[1.08]">YOUR</p>
              <p className="text-base sm:text-[17px] font-extrabold tracking-tight text-[#1C2D4B] uppercase leading-[1.08]">MIND</p>
              <p className="text-base sm:text-[17px] font-extrabold tracking-tight text-[#1C2D4B] uppercase leading-[1.08]">UPGRADED</p>
            </div>
            <div className="w-20 h-20 flex items-center justify-center">
              <BrainUpgraded3D className="w-full h-full object-contain" />
            </div>
          </div>
        </motion.footer>
      </div>


      {/* MOBILE & TABLET RESPONSIVE LAYOUT (lg:hidden) */}
      <div className="lg:hidden relative z-10 h-screen flex flex-col justify-between px-3 sm:px-6 py-2 overflow-hidden">
        {/* Mobile Header Navbar */}
        <Navbar />

        {/* Mobile Hero Headline & CTA Section */}
        <div className="px-3 pt-1 sm:pt-4">
          <HeroLeft />
        </div>

        {/* Mobile 3D Brain & Overlaid Glass Cards Composite */}
        <div className="relative my-2 min-h-[300px] flex flex-col items-center justify-center">
          
          {/* Active Learners Pill Card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={activeLearnersVariants}
            className="absolute top-1 right-2 z-30 glass-card-learners px-3 py-1 flex items-center gap-2"
          >
            <div className="flex -space-x-2 overflow-hidden">
              <img className="inline-block h-5 w-5 rounded-full ring-1 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="1" />
              <img className="inline-block h-5 w-5 rounded-full ring-1 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="2" />
              <img className="inline-block h-5 w-5 rounded-full ring-1 ring-white/90 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="3" />
            </div>
            <div>
              <p className="text-[11px] font-black text-white leading-none">544+</p>
              <p className="text-[8px] font-semibold text-white/80">Active Learners</p>
            </div>
          </motion.div>

          {/* Red Play Sphere Button on Mobile Brain */}
          <motion.button
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            onClick={togglePlay}
            className="glass-sphere-play w-[72px] h-[72px] rounded-full flex items-center justify-center cursor-pointer my-4 z-30"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white fill-current" />
            ) : (
              <Play className="w-5 h-5 text-white fill-current translate-x-0.5" />
            )}
          </motion.button>

          {/* Mobile Bottom Glass Cards Grid */}
          <div className="w-full max-w-[360px] grid grid-cols-2 gap-2 z-30">
            
            {/* 345 Sessions Tracked (Bottom Left) */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={sessionsTrackedVariants}
              className="glass-card-sessions p-3 flex flex-col justify-between"
            >
              <div className="text-center">
                <h3 className="text-xl font-black text-white leading-none">345</h3>
                <p className="text-[8px] font-semibold text-white/80 mt-0.5">sessions tracked</p>
              </div>
              <div className="grid grid-cols-2 gap-1 pt-1.5">
                <div className="glass-stat-subcard p-1 text-center">
                  <p className="text-[10px] font-extrabold text-white leading-none">24K</p>
                  <p className="text-[7px] font-medium text-white/80">data pts</p>
                </div>
                <div className="glass-stat-subcard p-1 text-center">
                  <p className="text-[10px] font-extrabold text-white leading-none">1.33</p>
                  <p className="text-[7px] font-medium text-white/80">avg score</p>
                </div>
              </div>
            </motion.div>

            {/* Neural Insights (Bottom Right) */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={neuralInsightsVariants}
              className="glass-card-insights p-3 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-white/20 p-0.5 flex items-center justify-center">
                  <BrainThumbnail className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-[7px] font-bold text-white/70 uppercase">Neural</p>
                  <h4 className="text-[11px] font-extrabold text-white leading-tight">Insights</h4>
                </div>
              </div>
              <div className="w-full h-7 pt-0.5">
                <DualSineWave />
              </div>
            </motion.div>

          </div>
        </div>

        {/* Mobile Footer Emblem */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={footerVariants}
          className="flex items-center justify-end gap-2.5 pb-2 pr-2"
        >
          <div className="text-right">
            <p className="text-[9px] font-extrabold text-[#1C2D4B] leading-none">YOUR</p>
            <p className="text-[9px] font-extrabold text-[#1C2D4B] leading-none">MIND</p>
            <p className="text-[9px] font-extrabold text-[#1C2D4B] leading-none">UPGRADED</p>
          </div>
          <div className="w-9 h-9">
            <BrainUpgraded3D className="w-full h-full object-contain" />
          </div>
        </motion.div>

      </div>

    </div>
  );
};

export default App;
