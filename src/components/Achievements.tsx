import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, MapPin, Award } from 'lucide-react';

export default function Achievements() {
  const stats = [
    {
      id: 'stat-events',
      value: '100+',
      label: 'Grand Scale Events Conducted',
      icon: Calendar,
      description: 'Fashion weeks, traditional festivals & elite corporate launch events.'
    },
    {
      id: 'stat-attendees',
      value: '200,000+',
      label: 'Delighted Attendees',
      icon: Users,
      description: 'A vibrant community of cultural practitioners, fashion elites and executives.'
    },
    {
      id: 'stat-cities',
      value: '50+',
      label: 'Strategic Cities Traversed',
      icon: MapPin,
      description: 'Unifying cultural heritage production across the landscape of India.'
    },
    {
      id: 'stat-partners',
      value: '100+',
      label: 'Corporate & Brand Partners',
      icon: Award,
      description: 'Collaborators ranging from industry leaders to designers & artists.'
    }
  ];

  return (
    <div id="achievements-section" className="bg-[#121212] py-20 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Decorative Gold Radial Mesh Grid background */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0F4C3A]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Subtle grid of stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              id={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-[#121212] border border-[#C9A45C]/15 rounded p-8 hover:border-[#C9A45C]/40 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between"
            >
              {/* Backglow element on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C3A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded pointer-events-none" />

              <div>
                {/* Visual Icon container */}
                <div role="img" aria-label={stat.label} className="w-12 h-12 rounded bg-gradient-to-br from-[#0F4C3A]/40 to-black border border-[#C9A45C]/25 flex items-center justify-center text-[#C9A45C] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-5 h-5" />
                </div>

                {/* Big Accent value highlight */}
                <span className="block font-serif text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#C9A45C] to-[#F7F3EB] group-hover:text-[#C9A45C] transition-all">
                  {stat.value}
                </span>

                {/* Quantitative Label */}
                <h3 className="font-serif text-sm font-semibold tracking-wider text-[#F7F3EB] uppercase mt-2">
                  {stat.label}
                </h3>
              </div>

              {/* Textual summary */}
              <p className="font-sans text-xs text-[#F7F3EB]/60 leading-relaxed mt-4 group-hover:text-[#F7F3EB]/80 transition-colors">
                {stat.description}
              </p>

              {/* Elegant Accent Border Pin */}
              <div className="absolute bottom-0 right-0 w-8 h-[2px] bg-[#C9A45C] scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
