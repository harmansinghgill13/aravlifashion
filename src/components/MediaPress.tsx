import React from 'react';
import { motion } from 'motion/react';
import { Quote, Newspaper, ExternalLink, Award } from 'lucide-react';
import { MediaArticle } from '../types';

interface MediaPressProps {
  articles: MediaArticle[];
}

export default function MediaPress({ articles }: MediaPressProps) {
  return (
    <div id="media" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Editorial grid backgrounds */}
      <div className="absolute left-0 top-0 w-full h-full bg-[radial-gradient(#C9A45C_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2 font-sans">
            JOURNALISTIC ACCUMULATION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
            MEDIA & PRESS REVIEWS
          </h2>
          <p className="text-xs sm:text-sm text-[#F7F3EB]/60 font-sans mt-3">
            National television showcases and luxury style publications review the grand scale productions and safety frameworks curated by Aravali Events.
          </p>
        </div>

        {/* Vogue Inspired Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Large Cover Column Story */}
          {articles[0] && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group border border-[#C9A45C]/30 rounded overflow-hidden shadow-2xl bg-[#121212] text-left"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={articles[0].image}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent z-10" />
                
                {/* Visual Label */}
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-[#121212] text-[#C9A45C] border border-[#C9A45C]/35 rounded text-[9px] font-sans font-bold tracking-widest uppercase">
                  VOGUE COVER REVIEW
                </span>
              </div>

              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-3 text-xs font-mono text-[#C9A45C] font-bold mb-4">
                  <span className="px-2.5 py-0.5 border border-[#C9A45C]/20 bg-[#C9A45C]/10 rounded">
                    {articles[0].publication}
                  </span>
                  <span>•</span>
                  <span>{articles[0].date}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#F7F3EB] group-hover:text-[#C9A45C] transition-colors leading-tight mb-4 uppercase">
                  {articles[0].title}
                </h3>

                <p className="text-xs sm:text-sm text-[#F7F3EB]/70 leading-relaxed font-sans mb-6 mb-max line-clamp-3">
                  {articles[0].excerpt}
                </p>

                <div className="flex items-center gap-2 cursor-pointer font-sans text-xs font-bold text-[#C9A45C] tracking-widest group-hover:text-[#F7F3EB] transition-colors">
                  <Newspaper className="w-4 h-4" />
                  <span>READ ORIGINAL REVIEW IN VOGUE</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Right Smaller Items Column List */}
          <div className="space-y-8 text-left">
            {articles.slice(1).map((art, idx) => (
              <motion.div
                key={art.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col sm:flex-row bg-[#121212] border border-[#C9A45C]/15 rounded p-5 gap-6 hover:border-[#C9A45C]/30 transition-all shadow-lg"
              >
                {/* Small thumbnail */}
                <div className="relative w-full sm:w-40 h-32 rounded overflow-hidden flex-shrink-0">
                  <img
                    src={art.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#121212]/20" />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-[9px] font-mono tracking-widest font-bold text-[#C9A45C] uppercase mb-2">
                      <span>{art.publication}</span>
                      <span>|</span>
                      <span>{art.date}</span>
                    </div>

                    <h4 className="font-serif text-base font-bold text-[#F7F3EB] group-hover:text-[#C9A45C] transition-all leading-snug line-clamp-2 uppercase">
                      {art.title}
                    </h4>

                    <p className="text-xs text-[#F7F3EB]/60 line-clamp-2 leading-relaxed font-sans mt-2">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold tracking-widest text-[#C9A45C] group-hover:text-[#F7F3EB] transition-colors cursor-pointer">
                    <span>Explore details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* General Media Quote banner */}
            <div className="p-6 bg-gradient-to-r from-black/80 to-[#121212] border-l-2 border-[#C9A45C] rounded flex gap-4 text-left shadow">
              <Quote className="w-10 h-10 text-[#C9A45C]/40 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-[#F7F3EB]/85 font-sans leading-relaxed italic">
                  "Aravali Events does not merely direct acts; they construct highly synchronized artistic monuments uniting Indian values with futuristic stadium engineering. Flawless coordinates."
                </p>
                <span className="block text-[8px] font-mono font-bold tracking-widest text-[#C9A45C] uppercase mt-2">
                  — TIMES NATIONAL ENTERTAINMENT AGENCY REPORT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
