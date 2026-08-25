import React from 'react';
import { motion } from 'framer-motion';
import { BrainXLogoMark } from './SVGAssets';

export const Navbar: React.FC = () => {
  const navbarVariants = {
    hidden: { opacity: 0, y: -35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
      className="relative z-40 w-full max-w-[1380px] mx-auto px-4 sm:px-7 py-2.5 sm:py-3.5 my-2 sm:my-5 rounded-full liquid-glass-navbar flex items-center justify-between pointer-events-auto"
    >
      {/* Brand Logo BRAINX with BRAINX Logo Mark */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center filter drop-shadow-[0_2px_8px_rgba(20,40,70,0.15)]">
          <BrainXLogoMark className="w-full h-full" />
        </div>
        <div className="flex items-baseline tracking-widest font-black text-lg sm:text-xl uppercase">
          <span className="text-[#142238]">BRAIN</span>
          <span className="text-[#4D76B8]">X</span>
        </div>
      </div>

      {/* Center Navigation Links with Active State Underline Indicator (Desktop) */}
      <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-semibold text-[#142238]/80">
        <div className="relative flex flex-col items-center py-1">
          <a href="#home" className="font-extrabold text-[#142238] tracking-tight">Home</a>
          <span className="absolute -bottom-1 w-7 h-[3px] rounded-full bg-gradient-to-r from-[#4D76B8] to-[#7B99BB] shadow-[0_1px_6px_rgba(77,118,184,0.6)]"></span>
        </div>
        <a href="#courses" className="hover:text-[#142238] transition-colors tracking-tight">Courses</a>
        <a href="#trainers" className="hover:text-[#142238] transition-colors tracking-tight">Trainers</a>
        <a href="#pricing" className="hover:text-[#142238] transition-colors tracking-tight">Pricing</a>
      </nav>

      {/* Right Header Actions */}
      <div className="flex items-center gap-3 sm:gap-6">
        <a
          href="#contact"
          className="glass-pill-nav px-4 sm:px-7 py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-widest text-[#142238] uppercase hover:bg-white/90 transition-all duration-300 shadow-sm whitespace-nowrap"
        >
          CONTACT US
        </a>
        <button className="w-6 h-6 sm:w-7 sm:h-7 flex flex-col justify-center items-center gap-1 sm:gap-1.5 text-[#142238] focus:outline-none cursor-pointer">
          <span className="w-4 sm:w-5 h-[2px] bg-[#142238] rounded-full"></span>
          <span className="w-4 sm:w-5 h-[2px] bg-[#142238] rounded-full"></span>
          <span className="w-4 sm:w-5 h-[2px] bg-[#142238] rounded-full"></span>
        </button>
      </div>
    </motion.header>
  );
};
