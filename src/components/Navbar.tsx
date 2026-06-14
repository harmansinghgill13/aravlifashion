import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, User, Award, ShieldAlert, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { logoImage } from '../lib/db';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onAdminClick: () => void;
  isAdminActive: boolean;
}

export default function Navbar({ onNavClick, activeSection, onAdminClick, isAdminActive }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Categories', id: 'categories' },
    { label: 'Upcoming', id: 'upcoming' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Services', id: 'services' },
    { label: 'Volunteers', id: 'volunteers' },
    { label: 'Partners', id: 'partners' },
    { label: 'Media', id: 'media' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-[#121212]/92 backdrop-blur-xl border-[#C9A45C]/15 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand container */}
          <div
            id="nav-logo"
            onClick={() => handleItemClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative h-20 w-auto transition-all duration-500">
              <img
                src={logoImage}
                alt="Aravli Events"
                className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[#F7F3EB] font-serif font-bold text-sm tracking-widest leading-none group-hover:text-[#C9A45C] transition-colors">
                ARAVLI
              </span>
              <span className="text-[#C9A45C] font-sans font-medium text-[7px] tracking-[0.25em] -mt-0.5 uppercase">
                Events & Production
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Menu */}
          <div id="desktop-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`btn-nav-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`relative px-3 py-1.5 font-sans font-medium text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeSection === item.id && !isAdminActive
                    ? 'text-[#C9A45C]'
                    : 'text-[#F7F3EB]/75 hover:text-[#F7F3EB]'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && !isAdminActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C9A45C] shadow-[0_1px_5px_#C9A45C]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="admin-dashboard-btn"
              onClick={onAdminClick}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 ${
                isAdminActive
                  ? 'bg-[#0F4C3A] text-[#F7F3EB] border-[#C9A45C] shadow-md shadow-[#0F4C3A]/25'
                  : 'bg-transparent text-[#C9A45C] border-[#C9A45C]/35 hover:bg-[#C9A45C]/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#F7F3EB]/90 hover:text-[#C9A45C] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Slide-out */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-40 backdrop-blur-md lg:hidden flex flex-col justify-center px-10"
          >
            {/* Top header on drawer */}
            <div className="absolute top-6 left-6 flex items-center gap-3">
              <div className="h-14 w-auto">
                <img
                  src={logoImage}
                  alt="Aravli Events"
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest text-[#F7F3EB] font-serif">ARAVLI</p>
                <p className="text-[8px] text-[#C9A45C] tracking-widest -mt-0.5 uppercase">Events</p>
              </div>
            </div>

            <button
              id="mobile-drawer-close"
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 text-[#F7F3EB]/70 hover:text-[#C9A45C]"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav list content */}
            <div id="mobile-nav-list" className="flex flex-col gap-5 my-auto py-10">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  id={`btn-mobile-nav-${item.id}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left font-serif text-2xl font-bold tracking-wide uppercase transition-colors ${
                    activeSection === item.id && !isAdminActive
                      ? 'text-[#C9A45C]'
                      : 'text-[#F7F3EB]/75 hover:text-[#C9A45C]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                id="btn-mobile-nav-admin"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.04 }}
                onClick={() => {
                  setIsOpen(false);
                  onAdminClick();
                }}
                className={`text-left font-serif text-2xl font-bold tracking-wide uppercase border-t border-[#C9A45C]/20 pt-4 flex items-center gap-2.5 ${
                  isAdminActive ? 'text-[#0F4C3A]' : 'text-[#C9A45C]'
                }`}
              >
                <Layers className="w-5 h-5 inline-block" />
                <span>Admin Panel</span>
              </motion.button>
            </div>

            {/* Bottom meta information */}
            <div className="absolute bottom-8 left-10 right-10 flex flex-col gap-1.5 border-t border-[#F7F3EB]/10 pt-4 text-center">
              <span className="text-[10px] text-[#F7F3EB]/50 uppercase tracking-[0.2em] font-sans">
                Aravli Events Luxury Experiences
              </span>
              <span className="text-xs text-[#C9A45C] tracking-wide font-sans">
                WhatsApp: +91 9610565657
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
