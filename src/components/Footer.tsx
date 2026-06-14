import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Youtube, Instagram, Facebook, Award, ArrowUp, Send, CheckCircle } from 'lucide-react';
import { logoImage } from '../lib/db';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Royal Showcase', id: 'home' },
    { label: 'Event Spheres', id: 'categories' },
    { label: 'Dates & Tickers', id: 'upcoming' },
    { label: 'Immersive Gallery', id: 'gallery' },
    { label: 'Concierge Services', id: 'services' },
    { label: 'Rhythm Volunteers', id: 'volunteers' },
    { label: 'Strategic Partners', id: 'partners' },
    { label: 'Magazine Editorial', id: 'media' },
    { label: 'Vogue Publications', id: 'blog' },
  ];

  return (
    <footer id="footer" className="bg-black border-t border-[#C9A45C]/25 text-[#F7F3EB]/80 pt-20 pb-10 relative overflow-hidden">
      
      {/* Absolute dark luxury linear decorations */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#0F4C3A] via-[#C9A45C] to-[#5B0E2D]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid splits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Corporate statement (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <div className="flex items-center gap-3 cursor-pointer mb-6" onClick={() => onNavClick('home')}>
              <img
                src={logoImage}
                alt="Aravli Events"
                className="h-16 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-[#F7F3EB] font-serif font-extrabold text-xl tracking-widest leading-none">
                  ARAVLI EVENTS
                </span>
                <span className="text-[#C9A45C] font-sans font-semibold text-[8px] tracking-[0.3em] uppercase">
                  Events & Elite Curation
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F7F3EB]/60 leading-relaxed font-sans mb-6">
              Aravli Events is an elite event management, entertainment, and large-scale staging production company based in Jaipur, India. We define absolute grandeur, prestige, and cultural heritage on futuristic experiential stages.
            </p>

            {/* Support hotline */}
            <div className="space-y-3 font-sans text-xs border-l-2 border-[#C9A45C] pl-4 py-1">
              <a href="tel:9610565657" className="flex items-center gap-2 text-[#C9A45C] hover:text-[#F7F3EB] transition-colors">
                <Phone className="w-4 h-4 text-[#C9A45C]" />
                <span className="font-mono font-bold">+91 9610565657 (Official support)</span>
              </a>
              <div className="flex items-center gap-2 text-[#F7F3EB]/70">
                <MapPin className="w-4 h-4 text-[#C9A45C]" />
                <span>Pink City, Jaipur, Rajasthan, India</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links list (lg:col-span-4) */}
          <div className="lg:col-span-4 text-left">
            <h3 className="font-serif text-sm font-black text-[#F7F3EB] uppercase tracking-wider mb-6 pb-2 border-b border-[#C9A45C]/15">
              GALAS & QUICK NAVIGATION
            </h3>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  id={`footer-nav-${link.id}`}
                  onClick={() => onNavClick(link.id)}
                  className="text-xs text-[#F7F3EB]/65 hover:text-[#C9A45C] transition-colors leading-none tracking-wide uppercase text-left font-sans font-semibold cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Newsletter & Socials (lg:col-span-4) */}
          <div className="lg:col-span-4 text-left">
            <h3 className="font-serif text-sm font-black text-[#F7F3EB] uppercase tracking-wider mb-6 pb-2 border-b border-[#C9A45C]/15">
              NEWSLETTER SIGNUP
            </h3>

            <p className="text-xs text-[#F7F3EB]/60 font-sans leading-relaxed mb-6">
              Receive private invitations, elite ticketing pre-sales, and Vogue design trends direct to your inbox.
            </p>

            {/* Newsletter input form */}
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 mb-6">
                <input
                  id="footer-email-input"
                  type="email"
                  required
                  placeholder="Invite-only Email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-black/80 border border-[#C9A45C]/25 focus:border-[#C9A45C] rounded px-4 py-3 text-xs outline-none text-[#F7F3EB]"
                />
                <button
                  id="footer-email-submit"
                  type="submit"
                  className="px-4 py-3 bg-[#0F4C3A] text-[#F7F3EB] border border-[#C9A45C]/30 rounded hover:bg-[#C9A45C] hover:text-black transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="p-3 bg-[#0F4C3A]/25 border border-emerald-500/40 rounded text-xs text-emerald-200 flex items-center gap-1.5 mb-6">
                <CheckCircle className="w-4 h-4 text-[#C9A45C]" />
                <span>Subscription logged. Thank you.</span>
              </div>
            )}

            {/* Social channels */}
            <div className="space-y-4">
              <span className="block text-[10px] text-[#C9A45C] font-mono tracking-widest uppercase">
                FOLLOW OUR COUTURE SHOWCASES:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://youtube.com/@aravlievents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded border border-[#C9A45C]/20 hover:border-[#C9A45C] bg-black flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#121212] transition-all"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com/aravlievents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded border border-[#C9A45C]/20 hover:border-[#C9A45C] bg-black flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#121212] transition-all"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com/aravlievents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded border border-[#C9A45C]/20 hover:border-[#C9A45C] bg-black flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#121212] transition-all"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Corporate Legal & Copyright Section */}
        <div className="border-t border-[#F7F3EB]/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <p className="text-[10px] font-mono tracking-wider text-[#C9A45C] uppercase">
              Event Management | Garba | Cultural Events | Fashion Shows | Spiritual Events
            </p>
            <p className="text-[10px] text-[#F7F3EB]/40 font-sans mt-1">
              © {new Date().getFullYear()} ARAVLI EVENTS & PRODUCTIONS CO. ALL RIGHTS RESERVED WORLDWIDE.
            </p>
          </div>

          <button
            id="btn-scroll-to-top"
            onClick={handleScrollToTop}
            className="px-4 py-2 bg-black border border-[#C9A45C]/35 hover:border-[#C9A45C] rounded text-xs text-[#C9A45C] font-mono tracking-widest uppercase flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
