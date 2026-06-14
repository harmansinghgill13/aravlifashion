import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowUpRight, ShieldCheck, Heart, Building } from 'lucide-react';
import { runwayImage, posterImage, dandiyaImage } from '../lib/db';

interface CategoryProps {
  onExploreEvents: (category: string) => void;
}

export default function EventCategories({ onExploreEvents }: CategoryProps) {
  const categories = [
    {
      id: 'fashion',
      title: 'Fashion Events',
      subtitle: 'Aravli Fashion Show 2026',
      image: runwayImage,
      description: 'Shaping international standards of elite design, featuring premier national couturiers and high-contrast digital stage curation.',
      highlights: ['Aravli Fashion Show 2026 (1)', 'Poster Showcase (25)', 'Full Image Collection'],
      icon: Sparkles,
      color: 'from-[#5B0E2D]/80 to-[#121212]/95'
    },
    {
      id: 'cultural',
      title: 'Cultural Events',
      subtitle: 'Aravli Dandiya Mahotsav',
      image: dandiyaImage,
      description: 'Celebrating the heavy traditional luxury of our country. Connecting communities through rhythm, heritage dances, and monumental staging.',
      highlights: ['aravli dandiya mahotsav (1).mp4', 'Rajasthan Cultural Festival', 'Dandiya Mahotsav (1-10)'],
      icon: Heart,
      color: 'from-[#0F4C3A]/85 to-[#121212]/95'
    },
    {
      id: 'spiritual',
      title: 'Spiritual Events',
      subtitle: 'Hanumat Rhythm Festival',
      image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=800',
      description: 'Sacred chanting, deep rhythmic assemblies, devotional acoustic production, and safe spiritual festivals bringing peace and unity.',
      highlights: ['Hanumat Rhythm Festival', 'Vedic Acoustics Assembly', 'Community Coordination'],
      icon: ShieldCheck,
      color: 'from-[#C9A45C]/40 to-[#121212]/95'
    },
    {
      id: 'corporate',
      title: 'Corporate Events',
      subtitle: 'Award Shows & Product Launches',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
      description: 'Product launches, global brand expositions, structural stage set constructions, and high-fidelity video installations for global leaders.',
      highlights: ['Award Shows', 'Product Launches', 'VIP Experience Management'],
      icon: Building,
      color: 'from-gray-900/90 to-[#121212]/95'
    }
  ];

  return (
    <div id="categories" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Decorative background vectors */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#0F4C3A]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-[#5B0E2D]/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Editorial Title Section */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-sans font-semibold block mb-2">
              Our Curated Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#F7F3EB] uppercase">
              DISTINCTIVE EVENT CATEGORIES
            </h2>
          </div>
          <p className="max-w-xs text-xs text-[#F7F3EB]/60 leading-relaxed font-sans mt-2">
            Every category represents a distinct ecosystem of absolute experiential luxury tailored to deliver unparalleled community pride and brand prominence.
          </p>
        </div>

        {/* 2x2 Bento-Style Grid */}
        <div id="categories-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categories.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <motion.div
                key={cat.id}
                id={`cat-card-${cat.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group relative h-[480px] rounded overflow-hidden border border-[#C9A45C]/15 flex items-end shadow-2xl"
              >
                {/* Background image zoom on card hover */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Gradated background mask */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-90 transition-opacity duration-500 group-hover:opacity-95 z-10`} />
                </div>

                {/* Substantive Card Overlays */}
                <div className="relative z-20 p-8 sm:p-10 w-full flex flex-col justify-end">
                  
                  {/* Top luxury label row */}
                  <div className="flex items-center justify-between mb-4 border-b border-[#C9A45C]/20 pb-4">
                    <div className="flex items-center gap-2 text-[#C9A45C]">
                      <IconComponent className="w-5 h-5" />
                      <span className="text-[10px] tracking-[0.2em] font-sans font-bold uppercase">
                        {cat.subtitle}
                      </span>
                    </div>
                    {/* Tiny visual link accent */}
                    <div className="w-8 h-8 rounded-full border border-[#C9A45C]/35 flex items-center justify-center text-[#C9A45C] group-hover:bg-[#C9A45C] group-hover:text-[#121212] transition-all duration-300 transform group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Curated Typography */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase mb-3">
                    {cat.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-[#F7F3EB]/70 leading-relaxed font-sans mb-6 mb-max">
                    {cat.description}
                  </p>

                  {/* Bullets List */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8">
                    {cat.highlights.map((hlt, hIdx) => (
                      <span key={hIdx} className="inline-flex items-center text-[10px] sm:text-xs text-[#C9A45C]/90 font-mono tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] mr-2 inline-block shadow-[0_0_8px_#C9A45C]" />
                        {hlt}
                      </span>
                    ))}
                  </div>

                  {/* Trigger Filter Navigation */}
                  <button
                    id={`btn-explore-cat-${cat.id}`}
                    onClick={() => onExploreEvents(cat.id)}
                    className="w-full py-3 bg-[#121212]/90 border border-[#C9A45C]/30 text-center text-xs font-sans font-semibold tracking-[0.15em] hover:tracking-[0.25em] text-[#C9A45C] uppercase rounded hover:bg-[#C9A45C] hover:text-[#121212] transition-all duration-300 cursor-pointer"
                  >
                    Explore Curated Events
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
