import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Landmark, Users, Video, Award, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      id: 'srv-mgmt',
      title: 'Full Event Management & Logistics',
      icon: HeartHandshake,
      description: 'End-to-end meticulous blueprinting, local permissions coordination, vendor routing, security networks, and hospitality check-ins.'
    },
    {
      id: 'srv-launch',
      title: 'Luxury Product Launching & Styling',
      icon: Monitor,
      description: 'Translating brand statements into dimensional experiences. Expertly managing lighting setups and custom stage structures.'
    },
    {
      id: 'srv-artist',
      title: 'Premium Artist Management & Booking',
      icon: Users,
      description: 'Exclusive communication channels to India\'s premium playback vocalists, models, classical instrument performers, and designers.'
    },
    {
      id: 'srv-stage',
      title: 'Stage, Truss & Production Architecture',
      icon: Landmark,
      description: 'Heavy architectural stage planning, high-fidelity LED wall installations, digital acoustic delays, and secure crowd barriers.'
    },
    {
      id: 'srv-brand',
      title: 'Exposition Branding & Spatial Curation',
      icon: Award,
      description: 'Curation of experiential VIP lounges, brand banner projection mappings, elite design motifs, and premium press setups.'
    },
    {
      id: 'srv-digital',
      title: 'Media Broadcast & Digital Amplification',
      icon: Video,
      description: 'Full high-definition multi-camera live streaming rigs, cinematic recaps reels editing, national television routing, and press coverage.'
    }
  ];

  return (
    <div id="services" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-[#0F4C3A]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-xl">
            <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2 font-sans">
              ENTERTAINMENT EXCELLENCE SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
              WHAT WE CONCIERGE
            </h2>
          </div>
          <p className="max-w-xs text-xs text-[#F7F3EB]/60 leading-relaxed font-sans text-left">
            We provide a premium suite of production solutions designed to satisfy rigorous fashion industry standards, corporate expectations, and massive cultural assemblies.
          </p>
        </div>

        {/* Services Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((srv, index) => {
            const IconComp = srv.icon;
            return (
              <motion.div
                key={srv.id}
                id={`service-card-${srv.id}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-[#121212] border border-[#C9A45C]/10 rounded p-8 hover:border-[#C9A45C]/35 transition-all duration-500 hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)] flex flex-col justify-between"
              >
                {/* Visual hovering card background flare */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0F4C3A]/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded pointer-events-none" />

                <div className="text-left">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded bg-black/80 border border-[#C9A45C]/25 text-[#C9A45C] flex items-center justify-center p-0.5 mb-6 group-hover:scale-110 group-hover:bg-[#C9A45C]/10 transition-all duration-300">
                    <IconComp className="w-5 h-5 text-[#C9A45C]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg font-bold text-[#F7F3EB] group-hover:text-[#C9A45C] tracking-wide uppercase transition-colors mb-3">
                    {srv.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#F7F3EB]/65 leading-relaxed font-sans group-hover:text-[#F7F3EB]/80 transition-colors">
                    {srv.description}
                  </p>
                </div>

                {/* Footnote accent bar */}
                <div className="w-8 h-[2px] bg-[#C9A45C] mt-8 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
