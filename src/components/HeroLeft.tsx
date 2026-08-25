import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { BrainButtonIcon } from './SVGAssets';

export const HeroLeft: React.FC = () => {
  const textVariants = {
    hidden: { opacity: 0, x: -35 },
    visible: (delay: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.0,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.95,
        delay: 0.85,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <div className="relative flex flex-col justify-center select-none z-20">
      
      {/* 1. Main 4-Line Heavy Headline (Responsive 5xl -> 7xl -> 88px) */}
      <h1 className="flex flex-col text-5xl sm:text-7xl lg:text-[88px] font-black leading-[0.88] tracking-[-0.035em] uppercase w-fit">
        <motion.span
          custom={0.15}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-[#182848]"
        >
          FIRST
        </motion.span>

        <motion.span
          custom={0.30}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-[#182848]"
        >
          PERSONAL
        </motion.span>

        <motion.span
          custom={0.45}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-gradient-brain self-end text-right"
        >
          BRAIN
        </motion.span>

        <motion.span
          custom={0.60}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-[#182848] self-end text-right"
        >
          TRAINER
        </motion.span>
      </h1>

      {/* 2. Subtitle Description */}
      <motion.p
        custom={0.72}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="mt-5 sm:mt-8 text-xs sm:text-base font-semibold text-[#1E2F50] max-w-[300px] sm:max-w-[360px] leading-[1.6]"
      >
        Train your mind with precision,<br className="hidden sm:block" />
        adapt in real time, and unlock<br className="hidden sm:block" />
        measurable cognitive performance.
      </motion.p>

      {/* 3. "Start Training" Capsule CTA Button */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={buttonVariants}
        className="mt-6 sm:mt-8"
      >
        <button className="h-13 sm:h-16 px-2 pr-6 sm:pr-7 rounded-full bg-white/70 backdrop-blur-md border border-white/90 shadow-[0_10px_25px_rgba(20,35,60,0.08)] flex items-center gap-3 sm:gap-4 transition-all duration-300 hover:scale-103 cursor-pointer">
          {/* Circular Left Icon Badge with Brain Outline */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#A1BCD8] flex items-center justify-center p-2 sm:p-2.5 shadow-inner text-white group-hover:scale-105 transition-transform">
            <BrainButtonIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[2]" />
          </div>
          <span className="text-sm sm:text-base font-extrabold text-[#182848] tracking-tight">Start Training</span>
          <ChevronRight className="w-4 h-4 text-[#182848] stroke-[2.5]" />
        </button>
      </motion.div>

      {/* 4. Bottom Pagination Indicator: 01 ── 02 */}
      <motion.div
        custom={0.95}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="mt-8 sm:mt-14 flex items-center gap-4 text-[#182848]"
      >
        <span className="text-sm font-bold text-[#182848]/80 tracking-wider">01</span>
        <div className="w-12 h-[2px] bg-[#182848]/70 rounded-full"></div>
        <span className="text-2xl font-black text-[#182848] tracking-tight">02</span>
      </motion.div>

    </div>
  );
};
