import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ChevronRight, Sparkles, Trophy } from 'lucide-react';
import { runwayImage, posterImage, dandiyaImage } from '../lib/db';

interface HeroProps {
  onRegisterClick: () => void;
  onPartnerClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onRegisterClick, onPartnerClick, onExploreClick }: HeroProps) {
  const slides = [
    {
      image: runwayImage,
      category: 'FASHION & EXCELLENCE',
      title: 'Aravli Fashion Show 2026',
      subtitle: 'Where Haute Couture Meets Grand Event Architecture'
    },
    {
      image: dandiyaImage,
      category: 'CULTURAL MAGNIFICENCE',
      title: 'Aravli Dandiya Mahotsav',
      subtitle: 'India\'s Largest Traditional Rhythmic Celebration'
    },
    {
      image: posterImage,
      category: 'CORPORATE EXCELLENCE',
      title: 'Award Shows & Product Launches',
      subtitle: 'Shaping Celebrated Narratives and High-End Artist Production'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="home-section" className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black flex items-center justify-center">
      
      {/* Immersive Slideshow Background with zoom & Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-black/60 z-10" />
            
            {/* Emerald/Burgundy luxury ambient gradient washes */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#121212] via-transparent to-[#0F4C3A]/30 z-15 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/30 via-transparent to-[#121212] z-20 pointer-events-none" />

            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Sparkles & Particles Canvas (CSS-based light drifts for execution speed) */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/5 w-1.5 h-1.5 rounded-full bg-[#C9A45C] animate-ping duration-1000" />
        <div className="absolute top-1/3 left-3/4 w-1 h-1 rounded-full bg-[#F7F3EB] animate-pulse duration-700" />
        <div className="absolute top-2/3 left-1/4 w-2 h-2 rounded-full bg-[#0F4C3A]/60 animate-pulse duration-1000" />
        <div className="absolute top-3/4 left-2/3 w-1.5 h-1.5 rounded-full bg-[#C9A45C] animate-ping duration-[2s]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Editorial Subheader Brand Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-[#121212]/80 backdrop-blur-md rounded-full border border-[#C9A45C]/30 text-[#C9A45C] font-sans text-[10px] tracking-[0.25em] uppercase mb-6"
        >
          <Sparkles className="w-3 h-3 text-[#C9A45C] animate-pulse" />
          <span>India\'s Premier Luxury Event Management & Production</span>
        </motion.div>

        {/* Cinematic Headline */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-black tracking-tight leading-[0.9] text-[#F7F3EB] uppercase"
          >
            CREATING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A45C] via-[#F7F3EB] to-[#C9A45C] tracking-tight">GRAND</span> <br /> EXPERIENCES
          </motion.h1>
        </div>

        {/* Description / Subheadline statement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="max-w-3xl text-sm sm:text-base md:text-lg text-[#F7F3EB]/80 font-sans tracking-wide leading-relaxed mb-10"
        >
          Building Unforgettable Memories. An Elite Event Production Circle Specializing in High Fashion Runway Shows, Immersive Cultural Festivals, Spiritual Gatherings, and Multi-Scale Corporate Entertainment.
        </motion.p>

        {/* CTA Button Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Main Booking/Register CTA */}
          <button
            id="hero-register-now"
            onClick={onRegisterClick}
            className="group relative w-full sm:w-auto px-8 py-4 rounded bg-[#0F4C3A] text-[#F7F3EB] border border-[#C9A45C]/40 text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#0F4C3A]/80 hover:shadow-[0_0_25px_rgba(15,76,58,0.5)] cursor-pointer"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-[#C9A45C] group-hover:rotate-12 transition-transform" />
              Register Now
            </span>
            <div className="absolute inset-0 w-full h-full bg-[#C9A45C]/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded" />
          </button>

          {/* Become Franchise / Partner CTA */}
          <button
            id="hero-become-partner"
            onClick={onPartnerClick}
            className="w-full sm:w-auto px-8 py-4 rounded bg-[#121212]/80 backdrop-blur-md text-[#C9A45C] border border-[#C9A45C] text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#C9A45C] hover:text-[#121212] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Become Partner</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Decorative Bottom Navigation indicator */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex flex-col items-center justify-center gap-1.5 pointer-events-none opacity-70">
        <span className="text-[9px] text-[#C9A45C] tracking-[0.3em] uppercase font-sans animate-pulse">
          Explore Aravli
        </span>
        <div onClick={onExploreClick} className="w-5 h-9 rounded-full border border-[#C9A45C]/40 flex items-start justify-center p-1 cursor-pointer pointer-events-auto group">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 rounded-full bg-[#C9A45C] group-hover:bg-[#F7F3EB]"
          />
        </div>
      </div>
    </div>
  );
}
