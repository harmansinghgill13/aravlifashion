import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Maximize2, X, Filter, Sparkles, Image, Film } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  items: GalleryItem[];
}

export default function Gallery({ items }: GalleryProps) {
  const [filter, setFilter] = useState<'all' | 'fashion' | 'cultural' | 'spiritual' | 'corporate'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = filter === 'all'
    ? items
    : items.filter(item => item.category === filter);

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const categories = [
    { label: 'ALL PORTFOLIO', id: 'all' },
    { label: 'FASHION SHOWS', id: 'fashion' },
    { label: 'CULTURAL GALA', id: 'cultural' },
    { label: 'SPIRITUAL UNITY', id: 'spiritual' },
    { label: 'CORPORATE BRANDING', id: 'corporate' }
  ];

  return (
    <div id="gallery" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Visual background ambient light */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#C9A45C]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Gallery Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2 font-sans">
            Cinematic Highlights Recaps
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
            EXPERIENTIAL GALLERY
          </h2>
          <p className="text-xs sm:text-sm text-[#F7F3EB]/60 leading-relaxed font-sans mt-4">
            Unveiling frozen moments of absolute cultural and commercial majesty. Filter through our historical portfolio of massive productions.
          </p>
        </div>

        {/* Categories Horizontal Filtering Menu */}
        <div id="gallery-filters" className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`btn-filter-${cat.id}`}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 sm:px-5 py-2 rounded text-[10px] font-sans font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-[#C9A45C] text-[#121212] border border-[#C9A45C] shadow-lg shadow-[#C9A45C]/15'
                  : 'bg-black/40 text-[#C9A45C] border border-[#C9A45C]/20 hover:bg-[#C9A45C]/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid Masonry-style */}
        <motion.div
          id="gallery-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                id={`gallery-item-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.5 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-72 rounded overflow-hidden border border-[#C9A45C]/10 shadow-lg cursor-pointer"
              >
                {/* Image panel */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                {/* Heavy overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity z-10" />

                {/* Interaction icons */}
                <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-[#F7F3EB]/25 flex items-center justify-center text-[#F7F3EB] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-[#C9A45C]" />
                </div>

                {/* Details overlays */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-left z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#C9A45C] text-black text-[8px] font-mono tracking-widest font-extrabold uppercase mb-2">
                    {item.category}
                  </span>
                  <h4 className="text-base font-serif font-bold text-[#F7F3EB] group-hover:text-[#C9A45C] transition-colors leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-[#F7F3EB]/60 font-sans leading-relaxed mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* FULLSCREEN LIGHTBOX ACCENT WINDOW */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            id="lightbox-window"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 flex flex-col items-center justify-center p-4 sm:p-10 select-none cursor-default"
          >
            {/* Top Close trigger row */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-30">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono tracking-widest text-[#C9A45C] uppercase">
                  {filteredItems[lightboxIndex].category}
                </span>
                <span className="text-xs text-[#F7F3EB]/60">|</span>
                <span className="text-xs text-[#F7F3EB] font-serif uppercase tracking-wider">
                  {filteredItems[lightboxIndex].title}
                </span>
              </div>

              <button
                id="btn-close-lightbox"
                onClick={() => setLightboxIndex(null)}
                className="p-2 border border-[#C9A45C]/30 rounded-full hover:bg-[#C9A45C] hover:text-[#121212] text-[#C9A45C] transition-all"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Immersive Image Display frame */}
            <div className="relative max-w-5xl max-h-[75vh] w-full h-full flex items-center justify-center">
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-full object-contain rounded border border-[#C9A45C]/20"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Footnote statement & Carousel navigation helpers */}
            <div className="absolute bottom-8 left-6 right-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F7F3EB]/10 pt-4 max-w-4xl mx-auto w-full">
              <p className="text-xs text-[#F7F3EB]/60 max-w-md text-left leading-relaxed">
                {filteredItems[lightboxIndex].description}
              </p>

              <div className="flex items-center gap-2">
                <button
                  id="btn-lightbox-prev"
                  onClick={handlePrev}
                  className="px-3.5 py-1.5 border border-[#C9A45C]/20 text-[#C9A45C] hover:bg-[#C9A45C]/10 text-[10px] font-mono tracking-widest uppercase cursor-pointer"
                >
                  PREV
                </button>
                <span className="text-xs text-[#C9A45C] font-mono">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  id="btn-lightbox-next"
                  onClick={handleNext}
                  className="px-3.5 py-1.5 border border-[#C9A45C]/20 text-[#C9A45C] hover:bg-[#C9A45C]/10 text-[10px] font-mono tracking-widest uppercase cursor-pointer"
                >
                  NEXT
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
