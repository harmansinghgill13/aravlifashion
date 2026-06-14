import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, UserCheck, Timer, Ticket, ChevronRight } from 'lucide-react';
import { EventItem } from '../types';

interface UpcomingEventsProps {
  events: EventItem[];
  onRegisterTrigger: (eventId: string) => void;
  selectedCategory: string;
}

export default function UpcomingEvents({ events, onRegisterTrigger, selectedCategory }: UpcomingEventsProps) {
  const filteredEvents = selectedCategory === 'all'
    ? events
    : events.filter(e => e.category === selectedCategory);

  // Closest featured event to display in the primary luxurious Countdown Card
  const featuredEvent = events.find(e => e.isFeatured) || events[0];

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!featuredEvent) return;
    
    const calculateTimeLeft = () => {
      const difference = +new Date(featuredEvent.date) - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [featuredEvent]);

  return (
    <div id="upcoming" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Absolute design frames */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0F4C3A]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Title Group */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2">CURATED EXPERIENCE DATES</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#F7F3EB] uppercase">UPCOMING GALA CALENDAR</h2>
          <p className="text-xs sm:text-sm text-[#F7F3EB]/60 font-sans leading-relaxed mt-4">
            Reserve your entry pass for India\'s most exclusive showcases. Dynamic seats map displays real-time visual tickets booking states.
          </p>
        </div>

        {/* Featured Countdown Canvas Banner */}
        {featuredEvent && (
          <motion.div
            id="featured-countdown-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-[#121212] border border-[#C9A45C]/30 rounded p-6 sm:p-10 mb-16 overflow-hidden flex flex-col xl:flex-row items-center gap-10 shadow-2xl"
          >
            {/* Visual background element */}
            <div className="absolute inset-0 z-0 opacity-15">
              <img
                src={featuredEvent.image}
                alt=""
                className="w-full h-full object-cover blur-sm pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Subtle radial emerald flare inside */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0F4C3A]/20 blur-[120px] rounded-full pointer-events-none z-0" />

            {/* Left Col: Event Details */}
            <div className="relative z-10 flex-1 flex flex-col items-start text-left">
              <span className="px-3 py-1 bg-[#C9A45C]/15 text-[#C9A45C] text-[10px] font-mono tracking-widest uppercase rounded border border-[#C9A45C]/25 mb-4">
                FEATURED HIGHLIGHT PREMIERE
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase mb-4">
                {featuredEvent.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#F7F3EB]/70 font-sans mb-6 max-w-2xl leading-relaxed">
                {featuredEvent.description}
              </p>

              {/* Event Meta Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full border-t border-[#F7F3EB]/10 pt-6 mb-6">
                <div className="flex items-center gap-3 text-[#F7F3EB]/85 font-sans text-xs">
                  <Calendar className="w-4.5 h-4.5 text-[#C9A45C]" />
                  <span>
                    <strong>Date:</strong> {new Date(featuredEvent.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[#F7F3EB]/85 font-sans text-xs">
                  <MapPin className="w-4.5 h-4.5 text-[#C9A45C]" />
                  <span>
                    <strong>Venue:</strong> {featuredEvent.venue}
                  </span>
                </div>
              </div>

              {/* Real-time Seat Availability Progress bar */}
              <div className="w-full">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-[#F7F3EB]/70 font-sans flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#C9A45C] animate-pulse" />
                    Seat Availability Status
                  </span>
                  <span className="text-xs text-[#C9A45C] font-mono font-bold">
                    {featuredEvent.totalSeats - featuredEvent.seatsBooked} / {featuredEvent.totalSeats} SEATS LEFT
                  </span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-[#C9A45C]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(featuredEvent.seatsBooked / featuredEvent.totalSeats) * 100}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[#0F4C3A] via-[#C9A45C] to-[#0F4C3A]"
                  />
                </div>
              </div>
            </div>

            {/* Right Col: Premium Countdown Clock */}
            <div className="relative z-10 w-full xl:w-80 flex flex-col items-center justify-center bg-black/50 border border-[#C9A45C]/25 p-8 rounded backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[#C9A45C] text-xs font-sans font-bold tracking-widest uppercase mb-6">
                <Timer className="w-4 h-4 text-[#C9A45C] animate-spin-[20s]" />
                <span>EXPERIENCE STARTING IN</span>
              </div>

              {/* Countdown Numbers */}
              <div className="grid grid-cols-4 gap-3 w-full text-center">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col">
                    <span className="font-serif text-3xl sm:text-4xl font-black text-[#F7F3EB] leading-none mb-1">
                      {String(value).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-[#C9A45C] uppercase tracking-widest font-sans">
                      {unit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Direct Instant Booking Trigger */}
              <button
                id={`btn-reg-featured-${featuredEvent.id}`}
                onClick={() => onRegisterTrigger(featuredEvent.id)}
                className="w-full py-3.5 bg-[#0F4C3A] border border-[#C9A45C]/40 text-center text-xs font-sans font-bold tracking-[0.2em] uppercase rounded hover:bg-[#C9A45C] hover:text-[#121212] transition-all duration-300 flex items-center justify-center gap-2 mt-8 cursor-pointer group"
              >
                <Ticket className="w-4 h-4 text-[#C9A45C] group-hover:text-[#121212]" />
                <span>SECURE ENTRY PASS</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Filtered Event Cards List */}
        <div id="events-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((evt, index) => {
            const seatsLeft = evt.totalSeats - evt.seatsBooked;
            const isSoldOut = seatsLeft <= 0;

            return (
              <motion.div
                key={evt.id}
                id={`event-card-${evt.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group relative bg-[#121212] border border-[#C9A45C]/15 hover:border-[#C9A45C]/40 rounded overflow-hidden flex flex-col h-full shadow-lg hover:shadow-[0_15px_40px_rgba(0,0,0,0.8)] transition-all duration-500"
              >
                {/* Image background block */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-105 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent z-10" />
                  <span className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded bg-[#121212]/92 backdrop-blur-md border border-[#C9A45C]/30 text-[#C9A45C] text-[10px] font-sans font-bold tracking-widest uppercase">
                    {evt.category}
                  </span>
                </div>

                {/* Text Body */}
                <div className="p-6 flex-1 flex flex-col justify-between relative z-20">
                  <div>
                    <h4 className="text-xl font-serif font-bold text-[#F7F3EB] group-hover:text-[#C9A45C] tracking-wide uppercase transition-colors mb-2">
                      {evt.title}
                    </h4>
                    <p className="text-xs text-[#F7F3EB]/65 font-sans leading-relaxed mb-4 line-clamp-3">
                      {evt.description}
                    </p>

                    {/* Venue and Date block */}
                    <div className="space-y-1.5 border-t border-[#F7F3EB]/10 pt-4 mb-4">
                      <div className="flex items-center gap-2 text-xs text-[#F7F3EB]/85 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-[#C9A45C]" />
                        <span>{new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#F7F3EB]/85 font-sans">
                        <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                        <span className="line-clamp-1">{evt.venue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Seat left counter & booking button */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-sans mb-4">
                      <span className="text-[#F7F3EB]/50">Availability Seats:</span>
                      <span className={`font-mono font-bold ${isSoldOut ? 'text-[#5B0E2D]' : 'text-[#C9A45C]'}`}>
                        {isSoldOut ? 'SOLD OUT' : `${seatsLeft} available`}
                      </span>
                    </div>

                    <button
                      id={`btn-reg-grid-${evt.id}`}
                      onClick={() => onRegisterTrigger(evt.id)}
                      disabled={isSoldOut}
                      className={`w-full py-3 text-center text-xs font-sans font-bold tracking-[0.15em] uppercase rounded transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                        isSoldOut
                          ? 'bg-[#121212] border border-red-950/40 text-[#F7F3EB]/35 pointer-events-none'
                          : 'bg-[#121212] hover:bg-[#0F4C3A] hover:text-[#F7F3EB] text-[#C9A45C] border border-[#C9A45C]/35'
                      }`}
                    >
                      <span>{isSoldOut ? 'Tickets Sold Out' : 'Register Entry Pass'}</span>
                      {!isSoldOut && <ChevronRight className="w-3.5 h-3.5 text-[#C9A45C]" />}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
