import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ticket, User, Mail, Phone, Calendar, MapPin, CheckCircle, ArrowLeft, Printer, Shield, Eye, Smartphone } from 'lucide-react';
import { EventItem, Registration } from '../types';
import { registerForEvent } from '../lib/db';

interface RegistrationFormProps {
  events: EventItem[];
  selectedEventId: string;
  onClose: () => void;
  onSuccess: (newReg: Registration) => void;
}

export default function RegistrationForm({ events, selectedEventId, onClose, onSuccess }: RegistrationFormProps) {
  const [eventId, setEventId] = useState(selectedEventId || events[0]?.id || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ticketsCount, setTicketsCount] = useState(1);
  const [ticketType, setTicketType] = useState<'VIP' | 'Regular' | 'Executive'>('Regular');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [ticketResult, setTicketResult] = useState<Registration | null>(null);

  const activeEvent = events.find(e => e.id === eventId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!eventId) return setError('Please choose a valid event.');
    if (!name.trim()) return setError('Please enter your full name.');
    if (!email.trim() || !email.includes('@')) return setError('Please provide a valid email address.');
    if (!phone.trim() || phone.length < 8) return setError('Please structural a valid mobile phone number.');

    if (activeEvent) {
      const seatsLeft = activeEvent.totalSeats - activeEvent.seatsBooked;
      if (seatsLeft < ticketsCount) {
        return setError(`Insufficient tickets available. Only ${seatsLeft} left.`);
      }
    }

    setIsSubmitting(true);

    try {
      // Register via our db service
      const res = registerForEvent({
        eventId,
        eventTitle: activeEvent?.title || 'Aravli Premium Event',
        name,
        email,
        phone,
        ticketsCount,
        ticketType
      });

      setTicketResult(res);
      onSuccess(res);
    } catch (err) {
      setError('Registration failed. Please contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="booking-system" className="relative bg-[#121212] min-h-[500px] border border-[#C9A45C]/35 rounded overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-[#0F4C3A]/3 z-0 pointer-events-none" />

      <AnimatePresence mode="wait">
        {!ticketResult ? (
          /* REGISTRATION FORM STATE */
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-8 sm:p-12 relative z-10"
          >
            <div className="flex justify-between items-start mb-8 border-b border-[#C9A45C]/20 pb-6">
              <div>
                <span className="text-[10px] text-[#C9A45C] tracking-[0.25em] uppercase font-sans font-bold">Secure Invitation</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase mt-1">
                  EVENT ENTRY CONCIERGE
                </h3>
              </div>
              <button
                id="btn-close-form"
                onClick={onClose}
                className="px-3 py-1.5 border border-[#C9A45C]/30 hover:border-[#C9A45C] text-[#C9A45C] hover:text-[#F7F3EB] text-xs uppercase font-sans font-semibold tracking-wider transition-all rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {error && (
              <div id="form-error" className="mb-6 p-4 bg-red-950/40 border border-red-500/50 rounded flex items-center gap-2.5 text-xs text-red-100 font-sans">
                <Shield className="w-5 h-5 text-red-500 inline-block flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              {/* Event Select Dropdown */}
              <div>
                <label className="block text-xs font-sans tracking-wider text-[#C9A45C] uppercase font-bold mb-2">
                  Select Luxury Experience <span className="text-[#C9A45C]">*</span>
                </label>
                <div className="relative">
                  <select
                    id="input-select-event"
                    value={eventId}
                    onChange={(e) => setEventId(e.target.value)}
                    className="w-full bg-black/80 border border-[#C9A45C]/25 focus:border-[#C9A45C] rounded px-4 py-3.5 text-xs sm:text-sm text-[#F7F3EB] font-sans outline-none appearance-none cursor-pointer"
                  >
                    {events.map(e => (
                      <option key={e.id} value={e.id} className="bg-black text-[#F7F3EB]">
                        {e.title} ({e.totalSeats - e.seatsBooked} seats remaining)
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#C9A45C]">
                    ▼
                  </div>
                </div>
              </div>

              {/* Multi Col Form Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-sans tracking-wider text-[#C9A45C] uppercase font-bold mb-2">
                    Full Name <span className="text-[#C9A45C]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A45C]/50">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      id="input-reg-name"
                      type="text"
                      placeholder="e.g. Arjun Sharma"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded pl-11 pr-4 py-3 text-xs sm:text-sm text-[#F7F3EB] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans tracking-wider text-[#C9A45C] uppercase font-bold mb-2">
                    Email Address <span className="text-[#C9A45C]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A45C]/50">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      id="input-reg-email"
                      type="email"
                      placeholder="e.g. arjun@luxurymail.in"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded pl-11 pr-4 py-3 text-xs sm:text-sm text-[#F7F3EB] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-sans tracking-wider text-[#C9A45C] uppercase font-bold mb-2">
                    Mobile Number <span className="text-[#C9A45C]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A45C]/50 text-xs font-mono font-bold">
                      +91
                    </span>
                    <input
                      id="input-reg-phone"
                      type="tel"
                      placeholder="9610565657"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded pl-12 pr-4 py-3 text-xs sm:text-sm text-[#F7F3EB] outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans tracking-wider text-[#C9A45C] uppercase font-bold mb-2">
                    Ticket Tier <span className="text-[#C9A45C]">*</span>
                  </label>
                  <div className="flex gap-2">
                    {['Regular', 'Executive', 'VIP'].map((tier) => (
                      <button
                        key={tier}
                        id={`btn-reg-tier-${tier}`}
                        type="button"
                        onClick={() => setTicketType(tier as any)}
                        className={`flex-1 py-3 text-xs font-sans font-semibold border rounded transition-all ${
                          ticketType === tier
                            ? 'bg-[#C9A45C] text-[#121212] border-[#C9A45C]'
                            : 'bg-black/40 border-[#C9A45C]/20 text-[#C9A45C] hover:bg-[#C9A45C]/10'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tickets count quantity with progress text */}
              <div className="flex items-center justify-between border-t border-[#F7F3EB]/10 pt-6">
                <div>
                  <span className="block text-xs text-[#F7F3EB]/80 font-bold uppercase tracking-wider font-sans">
                    Number of Entry Passes
                  </span>
                  <span className="text-[10px] text-[#C9A45C] font-sans">
                    VIP / Executive tiers provide high priority lounge access.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    id="btn-reg-count-minus"
                    type="button"
                    onClick={() => setTicketsCount(v => Math.max(1, v - 1))}
                    className="w-10 h-10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] font-bold rounded hover:bg-[#C9A45C]/15"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-base font-mono font-bold text-[#F7F3EB]">
                    {ticketsCount}
                  </span>
                  <button
                    id="btn-reg-count-plus"
                    type="button"
                    onClick={() => setTicketsCount(v => Math.min(5, v + 1))}
                    className="w-10 h-10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] font-bold rounded hover:bg-[#C9A45C]/15"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Rows */}
              <button
                id="btn-reg-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 py-4 rounded bg-[#0F4C3A] hover:bg-[#C9A45C] text-[#F7F3EB] hover:text-[#121212] border border-[#C9A45C]/40 hover:border-transparent text-xs font-sans font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Generating Invitation Pass...</span>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    <span>PROCESS SECURE REGISTRATION</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          /* LUXURY TICKET SUMMARY STATE */
          <motion.div
            key="ticket"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="p-8 sm:p-12 relative z-10"
          >
            <div className="text-center max-w-md mx-auto mb-10">
              <div className="w-16 h-16 rounded-full bg-[#0F4C3A]/25 border border-[#C9A45C]/40 flex items-center justify-center mx-auto text-[#C9A45C] mb-4 shadow-lg shadow-[#0F4C3A]/10">
                <CheckCircle className="w-8 h-8 text-[#C9A45C] animate-bounce" />
              </div>
              <h4 className="text-xl font-serif font-bold text-[#F7F3EB] uppercase tracking-wider">
                REGISTRATION CONFIRMED
              </h4>
              <p className="text-xs text-[#C9A45C] tracking-[0.15em] font-sans uppercase mt-1">
                Your luxury entry pass has been successfully generated
              </p>
              <p className="text-xs text-[#F7F3EB]/65 font-sans mt-3">
                We have transmitted confirmation instructions to <strong className="text-[#F7F3EB]">{email}</strong>. Present this digital code or physical paper pass at the entry gate scan points.
              </p>
            </div>

            {/* Visual Boarding Ticket Pass */}
            <div id="issued-pass-ticket" className="max-w-xl mx-auto bg-black border-2 border-[#C9A45C] rounded-lg overflow-hidden shadow-2xl relative text-left select-none">
              
              {/* Premium Header Accent banner */}
              <div className="bg-gradient-to-r from-[#0F4C3A] via-black to-[#0F4C3A] px-6 py-3 border-b border-[#C9A45C]/40 flex items-center justify-between">
                <span className="text-[10px] text-[#C9A45C] tracking-[0.2em] font-sans font-extrabold uppercase">
                  ARAVLI EVENTS CONCIERGE GALA PASS
                </span>
                <span className="text-[10px] text-[#F7F3EB] font-serif tracking-tight px-2 py-0.5 border border-[#C9A45C]/30 bg-black/40 rounded uppercase font-bold">
                  {ticketResult.ticketType} PASS
                </span>
              </div>

              {/* Pass Main Grid */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
                {/* Left Section: Meta details */}
                <div className="sm:col-span-2 space-y-4">
                  <div>
                    <span className="text-[8px] text-[#C9A45C] font-mono uppercase block tracking-widest">
                      Luxurious Presentation:
                    </span>
                    <p className="text-lg font-serif font-black tracking-wide text-[#F7F3EB] uppercase line-clamp-2">
                      {ticketResult.eventTitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[8px] text-[#C9A45C] font-mono uppercase block tracking-widest">
                        GUEST NAME:
                      </span>
                      <p className="text-sm font-sans font-semibold text-[#F7F3EB] tracking-wide truncate">
                        {ticketResult.name}
                      </p>
                    </div>
                    <div>
                      <span className="text-[8px] text-[#C9A45C] font-mono uppercase block tracking-widest">
                        PASS QUANTITY:
                      </span>
                      <p className="text-sm font-sans font-semibold text-[#F7F3EB] tracking-wide">
                        {ticketResult.ticketsCount} {ticketResult.ticketsCount > 1 ? 'Guests' : 'Guest'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-[#F7F3EB]/10">
                    <div className="flex items-center gap-1.5 text-xs text-[#F7F3EB]/85 font-sans">
                      <Calendar className="w-3.5 h-3.5 text-[#C9A45C]" />
                      <span>{new Date(activeEvent?.date || '').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#F7F3EB]/70 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                      <span className="line-clamp-1">{activeEvent?.venue || 'The Aravli Ballroom'}</span>
                    </div>
                  </div>
                </div>

                {/* Right Section: Unique Custom Visual QR placeholder */}
                <div className="flex flex-col items-center justify-center p-4 bg-[#F7F3EB] rounded border border-[#C9A45C] sm:w-auto w-40 mx-auto">
                  {/* Pseudo-QR codes using stylized divs */}
                  <div className="w-28 h-28 bg-white p-2.5 flex flex-col items-center justify-center relative border border-gray-300">
                    {/* Generative QR visual art */}
                    <div className="w-24 h-24 grid grid-cols-4 gap-1 opacity-90 p-0.5">
                      <div className="bg-black rounded-sm border border-white" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-transparent" />
                      <div className="bg-black rounded-sm border border-white" />
                      <div className="bg-transparent" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-transparent" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-transparent" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-black rounded-sm border border-white" />
                      <div className="bg-transparent text-[8px] font-mono select-none" />
                      <div className="bg-black rounded-sm" />
                      <div className="bg-black rounded-sm" />
                    </div>
                    {/* Overlay small seal */}
                    <div className="absolute w-5 h-5 bg-[#121212] border border-[#C9A45C] rounded-full flex items-center justify-center text-[7px] text-[#C9A45C] font-bold">
                      A
                    </div>
                  </div>
                  <span className="text-[8px] font-mono tracking-widest text-[#121212] font-bold mt-2">
                    {ticketResult.qrCode}
                  </span>
                </div>
              </div>

              {/* Custom ticket tear barcode */}
              <div className="bg-black border-t border-dashed border-[#C9A45C]/50 px-6 py-4 flex flex-col items-center relative gap-1.5">
                {/* Visual authentic ticket punch circles */}
                <span className="absolute -left-3 top-[-10px] w-5 h-5 bg-[#121212] rounded-full border border-r-[#C9A45C] border-y-transparent select-none z-10" />
                <span className="absolute -right-3 top-[-10px] w-5 h-5 bg-[#121212] rounded-full border border-l-[#C9A45C] border-y-transparent select-none z-10" />

                {/* Simulated luxury barcode */}
                <div className="h-6 w-full max-w-[280px] flex gap-[2px] opacity-85 hover:opacity-100 transition-opacity">
                  {[...Array(42)].map((_, idx) => (
                    <div
                      key={idx}
                      className="bg-[#F7F3EB] h-full"
                      style={{ width: `${(idx % 3 === 0 || idx % 7 === 0) ? 3 : 1}px` }}
                    />
                  ))}
                </div>
                <span className="text-[8px] font-mono text-[#C9A45C]/80 tracking-[0.4em] uppercase">
                  * SECURITY SECURED VERIFICATION *
                </span>
              </div>
            </div>

            {/* Success pass actions */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="btn-print-pass"
                onClick={handlePrint}
                className="w-full sm:w-auto px-6 py-3 bg-[#121212] hover:bg-[#C9A45C] hover:text-[#121212] text-[#C9A45C] border border-[#C9A45C] text-xs font-sans font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Entry Pass</span>
              </button>

              <button
                id="btn-book-another"
                onClick={() => {
                  setTicketResult(null);
                  setName('');
                  setEmail('');
                  setPhone('');
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#0F4C3A] hover:bg-[#0F4C3A]/80 text-[#F7F3EB] border border-[#C9A45C]/30 text-xs font-sans font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Register Another Match</span>
              </button>

              <button
                id="btn-back-gala"
                onClick={onClose}
                className="w-full sm:w-auto text-[#F7F3EB]/60 hover:text-[#C9A45C] text-xs font-sans font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 py-3"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to site</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
