import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, FileCode2, Phone, Sparkles, MapPin, ExternalLink, Mail, ArrowRight } from 'lucide-react';

// Import our custom components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import EventCategories from './components/EventCategories';
import UpcomingEvents from './components/UpcomingEvents';
import RegistrationForm from './components/RegistrationForm';
import VolunteerForm from './components/VolunteerForm';
import PartnershipForm from './components/PartnershipForm';
import Gallery from './components/Gallery';
import Services from './components/Services';
import MediaPress from './components/MediaPress';
import Blog from './components/Blog';
import Footer from './components/Footer';

// Import our DB / storage methods
import {
  getEvents,
  getRegistrations,
  getVolunteers,
  getPartners,
  getGallery,
  getBlogs,
  getMedia,
  saveEvent,
  deleteEvent,
  updateVolunteerStatus,
  updatePartnerStatus
} from './lib/db';
import { EventItem, Registration, VolunteerApplication, PartnerApplication } from './types';
import Dashboard from './components/Dashboard';

export default function App() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>([]);
  const [partners, setPartners] = useState<PartnerApplication[]>([]);
  
  // Static datasets
  const galleryItems = getGallery();
  const blogPosts = getBlogs();
  const mediaArticles = getMedia();

  // Selected filters/states
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookingEventId, setBookingEventId] = useState<string | null>(null);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Load state on mount
  useEffect(() => {
    refreshData();

    // Scroll reveal/intersection observer to track active navbar index
    const sections = ['home-section', 'categories', 'upcoming', 'gallery', 'services', 'volunteers', 'partners', 'media', 'blog', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            // map active section beautifully
            const normSect = sect.replace('-section', '');
            setActiveSection(normSect);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const refreshData = () => {
    setEvents(getEvents());
    setRegistrations(getRegistrations());
    setVolunteers(getVolunteers());
    setPartners(getPartners());
  };

  // Nav actions
  const handleNavClick = (sectionId: string) => {
    setIsAdminPanelOpen(false);
    const element = document.getElementById(sectionId === 'home' ? 'home-section' : sectionId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleExploreCategory = (category: string) => {
    setSelectedCategory(category);
    handleNavClick('upcoming');
  };

  // Admin dynamic updates
  const handleAddEvent = (newEvt: EventItem) => {
    saveEvent(newEvt);
    refreshData();
  };

  const handleDeleteEvent = (id: string) => {
    deleteEvent(id);
    refreshData();
  };

  const handleUpdateVolunteer = (id: string, status: 'approved' | 'rejected') => {
    updateVolunteerStatus(id, status);
    refreshData();
  };

  const handleUpdatePartner = (id: string, status: 'reviewed' | 'accepted') => {
    updatePartnerStatus(id, status);
    refreshData();
  };

  return (
    <div className="bg-[#121212] min-h-screen text-[#F7F3EB] font-sans antialiased selection:bg-[#C9A45C] selection:text-[#121212]">
      
      {/* Stickyt Glass Header Navbar */}
      <Navbar
        onNavClick={handleNavClick}
        activeSection={activeSection}
        onAdminClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
        isAdminActive={isAdminPanelOpen}
      />

      {/* Main Container contents */}
      <AnimatePresence mode="wait">
        {isAdminPanelOpen ? (
          /* OUT-OF-BAND MODAL PORTAL: ADMIN BOARD */
          <motion.div
            key="admin-terminal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="pt-28 pb-16 px-6 max-w-7xl mx-auto"
          >
            <Dashboard
              events={events}
              registrations={registrations}
              volunteers={volunteers}
              partners={partners}
              onAddEvent={handleAddEvent}
              onDeleteEvent={handleDeleteEvent}
              onUpdateVolunteerStatus={handleUpdateVolunteer}
              onUpdatePartnerStatus={handleUpdatePartner}
              onClose={() => setIsAdminPanelOpen(false)}
            />
          </motion.div>
        ) : (
          /* THE VISUAL STORYTELLING WEBSITE EXPERIENCE */
          <motion.div
            key="public-landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* HERO SLIDER MODULE */}
            <Hero
              onRegisterClick={() => handleNavClick('upcoming')}
              onPartnerClick={() => handleNavClick('partners')}
              onExploreClick={() => handleNavClick('categories')}
            />

            {/* GRAND NUMBERS HIGHLIGHT SECTION */}
            <Achievements />

            {/* EVENT CATEGORIES SECTOR */}
            <EventCategories onExploreEvents={handleExploreCategory} />

            {/* UPCOMING SHOWS & TICKETING SCHEDULER */}
            <UpcomingEvents
              events={events}
              onRegisterTrigger={(id) => setBookingEventId(id)}
              selectedCategory={selectedCategory}
            />

            {/* REGISTRATION SYSTEM OVERLAY (IF TRIGGERED) */}
            <AnimatePresence>
              {bookingEventId && (
                <div id="booking-modal-overlay" className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto scrollbar-thin">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded custom-scrollbar"
                  >
                    <RegistrationForm
                      events={events}
                      selectedEventId={bookingEventId}
                      onClose={() => setBookingEventId(null)}
                      onSuccess={() => {
                        refreshData();
                      }}
                    />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* EXPERIENTIAL GALLERY PORTFOLIO */}
            <Gallery items={galleryItems} />

            {/* CONCIERGE SERVICES GRID */}
            <Services />

            {/* VOLUNTEER FORMS SECTION */}
            <VolunteerForm />

            {/* PARTNERSHIP & FRANCHISE OPPORTUNITIES */}
            <PartnershipForm />

            {/* PRESS coverage REVIEWS */}
            <MediaPress articles={mediaArticles} />

            {/* COUTURE BLOG TRENDS ARTICLES */}
            <Blog posts={blogPosts} />

            {/* DUAL CODES: DESIGN CONTACT MAP FORM CARD */}
            <div id="contact" className="bg-[#121212] py-24 relative overflow-hidden text-left border-t border-[#C9A45C]/15">
              <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#0F4C3A]/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Left Side: Contact details */}
                  <div>
                    <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2 font-sans">
                      IMMEDIATE ESTABLISHMENT
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase mb-6">
                      CONNECT WITH EXCELLENCE
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F7F3EB]/70 leading-relaxed font-sans mb-8">
                      Planning a high designer fashion display, multi-state cultural festival, or private brand launch celebration? Speak to our Master of Ceremonies directly. 
                    </p>

                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full border border-[#C9A45C]/25 bg-black/50 flex flex-shrink-0 items-center justify-center text-[#C9A45C]">
                          <Phone className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#C9A45C] tracking-widest font-mono uppercase">Official Hotline WhatsApp</span>
                          <a href="tel:9610565657" className="text-sm font-sans font-extrabold text-[#F7F3EB] hover:text-[#C9A45C] block">
                            +91 9610565657 (Fast Responses)
                          </a>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full border border-[#C9A45C]/25 bg-black/50 flex flex-shrink-0 items-center justify-center text-[#C9A45C]">
                          <Mail className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#C9A45C] tracking-widest font-mono uppercase">VIP business queries</span>
                          <span className="text-sm font-sans font-extrabold text-[#F7F3EB]">
                            vip@aravlievents.in
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full border border-[#C9A45C]/25 bg-black/50 flex flex-shrink-0 items-center justify-center text-[#C9A45C]">
                          <MapPin className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#C9A45C] tracking-widest font-mono uppercase">Jaipur headquarters</span>
                          <span className="text-xs sm:text-sm text-[#F7F3EB]/80 font-sans block max-w-sm">
                            C-104, Royal Orchid Arcade, Tonk Road, Jaipur, Rajasthan, 302015
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Luxury Map Locator Board representation */}
                  <div className="p-8 rounded border border-[#C9A45C]/30 bg-black/40 shadow-2xl relative">
                    <h3 className="font-serif text-base font-bold text-[#F7F3EB] tracking-wide uppercase mb-4 border-b border-[#C9A45C]/15 pb-2 flex justify-between items-center">
                      <span>JAIPUR LOGISTICAL HUB MAP</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    </h3>

                    {/* Aesthetic Map frame display */}
                    <div className="h-64 rounded bg-zinc-950 border border-[#C9A45C]/15 relative overflow-hidden shadow-inner flex flex-col justify-between p-6 text-center select-none">
                      
                      {/* Dark grid map graphic effect */}
                      <div className="absolute inset-0 z-0 bg-[radial-gradient(#C9A45C_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-90 z-0" />

                      {/* Map Locator pin */}
                      <div className="m-auto z-10 flex flex-col items-center justify-center gap-2">
                        <div className="w-12 h-12 bg-[#0F4C3A] rounded-full border border-[#C9A45C] flex items-center justify-center text-[#C9A45C] shadow-lg shadow-[#0F4C3A]/40 scale-110 animate-bounce">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <p className="font-serif text-xs font-bold text-[#F7F3EB] tracking-wider uppercase mt-1">
                          ARAVLI HEADQUARTERS
                        </p>
                        <p className="text-[10px] text-[#C9A45C] tracking-widest font-mono -mt-1 font-bold">
                          JAIPUR, INDIA
                        </p>
                      </div>

                      <div className="z-10 bg-black/75 p-3 rounded border border-[#C9A45C]/25 flex items-center justify-between">
                        <span className="text-[9px] text-[#F7F3EB]/65 uppercase tracking-wider font-mono">Tonk Road Logistical Hub</span>
                        <a
                          href="https://maps.google.com/?q=Jaipur"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[9px] text-[#C9A45C] hover:text-[#F7F3EB] transition-colors flex items-center gap-1 uppercase font-bold"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* LUXURY FOOTER BRAND SEALS */}
            <Footer onNavClick={handleNavClick} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
