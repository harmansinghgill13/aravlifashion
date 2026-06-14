import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Clock, ArrowLeft, Bookmark, Heart, Send } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogProps {
  posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <div id="blog" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Editorial background frames */}
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-[#5B0E2D]/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <AnimatePresence mode="wait">
          {!activePost ? (
            /* BLOGS INDEX VIEWER */
            <motion.div
              key="index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header Title */}
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2 font-sans">
                  EDITORIAL INSIGHTS & ESSAYS
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
                  VOGUE STYLE GALA BLOG
                </h2>
                <p className="text-xs sm:text-sm text-[#F7F3EB]/60 font-sans mt-3">
                  Dive into essays composed by our creative designers detailing production frameworks, traditional Indian art revivals, and future event styling.
                </p>
              </div>

              {/* Grid Lists */}
              <div id="blog-posts-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    id={`blog-card-${post.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="group flex flex-col justify-between h-full bg-[#121212] border border-[#C9A45C]/10 hover:border-[#C9A45C]/35 rounded overflow-hidden shadow-lg transition-all duration-500"
                  >
                    <div>
                      {/* Thumbnail frame */}
                      <div className="relative h-52 w-full overflow-hidden cursor-pointer" onClick={() => setActivePost(post)}>
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#121212]/30" />
                        <span className="absolute bottom-4 left-4 z-20 px-2.5 py-1 bg-black text-[#C9A45C] text-[9px] font-sans font-bold tracking-widest uppercase border border-[#C9A45C]/25">
                          {post.category}
                        </span>
                      </div>

                      {/* Post body details */}
                      <div className="p-6 text-left">
                        <div className="flex items-center gap-3 text-[10px] font-mono text-[#C9A45C]/80 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#C9A45C]" />
                            {post.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#C9A45C]" />
                            {post.readTime}
                          </span>
                        </div>

                        <h3
                          onClick={() => setActivePost(post)}
                          className="text-lg font-serif font-bold text-[#F7F3EB] hover:text-[#C9A45C] tracking-wide leading-snug cursor-pointer uppercase transition-colors mb-3 line-clamp-2"
                        >
                          {post.title}
                        </h3>

                        <p className="text-xs text-[#F7F3EB]/65 font-sans leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 text-left border-t border-[#F7F3EB]/5 mt-4">
                      <button
                        id={`btn-read-post-${post.id}`}
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[#C9A45C] hover:text-[#F7F3EB] tracking-widest uppercase transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#C9A45C]" />
                        <span>Read complete essay</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* DETAILED BLOG READER PANEL */
            <motion.article
              key="post-detail"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto bg-black border border-[#C9A45C]/30 rounded-lg overflow-hidden shadow-2xl p-6 sm:p-12 text-left"
            >
              {/* Back navigation buttons */}
              <button
                id="btn-back-to-blogs"
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-[#C9A45C]/30 text-[#C9A45C] hover:text-[#121212] hover:bg-[#C9A45C] rounded text-xs font-sans font-bold tracking-widest uppercase transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Editorial index</span>
              </button>

              {/* Categorization & Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9A45C]/20 pb-4 mb-6">
                <span className="px-3 py-1 bg-[#C9A45C]/15 text-[#C9A45C] text-xs font-sans font-extrabold tracking-widest uppercase rounded border border-[#C9A45C]/25">
                  {activePost.category}
                </span>

                <div className="flex items-center gap-4 text-xs font-mono text-[#F7F3EB]/60">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-[#C9A45C]" /> {activePost.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-[#C9A45C]" /> {activePost.readTime}</span>
                </div>
              </div>

              {/* Title representation */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#F7F3EB] uppercase tracking-wide leading-tight mb-8">
                {activePost.title}
              </h1>

              {/* Article Big header image */}
              <div className="relative h-96 w-full rounded overflow-hidden border border-[#C9A45C]/20 mb-10 shadow-lg">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Substantive Reading content copy */}
              <div className="prose prose-invert prose-emerald text-[#F7F3EB]/85 font-sans leading-relaxed text-sm sm:text-base space-y-6">
                <p className="font-semibold text-[#F7F3EB] text-base border-l-2 border-[#C9A45C] pl-4 italic">
                  {activePost.excerpt}
                </p>

                <p className="leading-relaxed">
                  {activePost.content}
                </p>

                <p className="leading-relaxed pt-3">
                  At Aravli Events, we believe that large-scale corporate shows, high fashion runways, or spiritual celebrations should not be treated as simple event logs. They are monuments of human memory. Designing them demands extreme architectural discipline, pristine acoustics, safe logistical planning, and traditional aesthetics. 
                </p>

                <p className="leading-relaxed">
                  Join our journey as we continue to shape India\'s cultural landscapes, training regional volunteer committees and delivering unparalleled brand precision that establishes true luxury.
                </p>
              </div>

              {/* Sharing details / Bookmarks footer */}
              <div className="flex items-center justify-between border-t border-[#F7F3EB]/10 pt-8 mt-12 text-xs font-sans text-[#F7F3EB]/60">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 hover:text-[#C9A45C] cursor-pointer">
                    <Heart className="w-4.5 h-4.5 text-[#C9A45C]" />
                    <span>248 Likes</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-[#C9A45C] cursor-pointer">
                    <Bookmark className="w-4.5 h-4.5 text-[#C9A45C]" />
                    <span>Save Essay</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    placeholder="Subscribe email"
                    className="bg-black border border-[#C9A45C]/30 focus:border-[#C9A45C] rounded px-3 py-1.5 text-xs outline-none text-[#F7F3EB]"
                  />
                  <button className="p-2 border border-[#C9A45C] text-[#C9A45C] rounded hover:bg-[#C9A45C] hover:text-[#121212] transition-all cursor-pointer">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
