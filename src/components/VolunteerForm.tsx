import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, ShieldAlert, CheckCircle, MapPin, Notebook, Briefcase, Heart, Award } from 'lucide-react';
import { applyAsVolunteer } from '../lib/db';

export default function VolunteerForm() {
  const [role, setRole] = useState<'volunteer' | 'coordinator' | 'district_head'>('volunteer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [state, setState] = useState('Rajasthan');
  const [experience, setExperience] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) return setError('Please structure your name.');
    if (!email.trim() || !email.includes('@')) return setError('Please specify a valid email address.');
    if (!phone.trim() || phone.length < 8) return setError('Please specify a valid mobile phone.');
    if (!district.trim()) return setError('Please specify your home district.');

    setIsSubmitting(true);
    try {
      applyAsVolunteer({
        name,
        email,
        phone,
        role,
        district,
        state,
        experience: experience.trim() || 'Excited to contribute to Aravli spiritual coordination.'
      });

      setSuccess(true);
    } catch (err) {
      setError('Failed to process application. Please contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const programs = [
    {
      id: 'volunteer',
      title: 'Festival Volunteer',
      badge: 'Community Core',
      description: 'Support core hospitality, crowd welcoming, backstage coordination, and site operations during the epic rhythm nights.'
    },
    {
      id: 'coordinator',
      title: 'City Coordinator',
      badge: 'Management Tier',
      description: 'Lead batches of volunteers, manage hospitality check-ins, local logistical movements, and media desk setups.'
    },
    {
      id: 'district_head',
      title: 'District Representative',
      badge: 'Executive Lead',
      description: 'The highest localized leadership. Coordinate youth divisions, direct mobilization, and govern regional transport routes.'
    }
  ];

  return (
    <div id="volunteers" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Absolute background graphics */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#5B0E2D]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="text-left">
            <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2">
              HANUMAT RHYTHM VOLUNTEERS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
              HELP US MOBILIZE HERITAGE
            </h2>
            <p className="text-xs sm:text-sm text-[#F7F3EB]/70 leading-relaxed font-sans mt-4 max-w-lg">
              The Hanumat Rhythm Festival thrives on divine volunteer energy. Join over 2,500 cultural leaders, artists, coordinators and district heads dedicating their coordination to craft seamless, safe spiritual gatherings across Rajasthan.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-start lg:justify-end">
            <div className="p-4 bg-[#121212] border border-[#C9A45C]/15 rounded flex items-center gap-3">
              <Users className="w-5 h-5 text-[#C9A45C]" />
              <div className="text-left">
                <span className="block font-mono text-lg font-bold text-[#F7F3EB]">2,500+</span>
                <span className="text-[10px] text-[#F7F3EB]/60 uppercase tracking-widest">Active Members</span>
              </div>
            </div>
            <div className="p-4 bg-[#121212] border border-[#C9A45C]/15 rounded flex items-center gap-3">
              <Award className="w-5 h-5 text-[#C9A45C]" />
              <div className="text-left">
                <span className="block font-mono text-lg font-bold text-[#F7F3EB]">33</span>
                <span className="text-[10px] text-[#F7F3EB]/60 uppercase tracking-widest">Districts Engaged</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Box */}
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="volunteer-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#121212] border border-[#C9A45C]/20 rounded overflow-hidden shadow-2xl"
            >
              
              {/* Left Side: Program Choice Cards */}
              <div className="lg:col-span-5 bg-black/40 p-8 sm:p-10 border-r border-[#C9A45C]/10 flex flex-col justify-between">
                <div className="space-y-6">
                  <h3 className="text-base text-[#C9A45C] font-serif font-bold uppercase tracking-widest border-b border-[#C9A45C]/25 pb-3">
                    CHOOSE YOUR CALLING TIER:
                  </h3>

                  <div className="space-y-4">
                    {programs.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setRole(p.id as any)}
                        className={`p-5 rounded border text-left cursor-pointer transition-all ${
                          role === p.id
                            ? 'bg-[#0F4C3A]/25 border-[#C9A45C] shadow-lg'
                            : 'bg-black/50 border-[#C9A45C]/15 hover:border-[#C9A45C]/45 hover:bg-black/80'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-serif text-sm font-black text-[#F7F3EB] uppercase tracking-wide">
                            {p.title}
                          </span>
                          <span className="text-[8px] font-sans font-bold tracking-widest border px-2 py-0.5 rounded uppercase bg-black text-[#C9A45C] border-[#C9A45C]/30">
                            {p.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#F7F3EB]/60 leading-relaxed font-sans">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#F7F3EB]/10 flex items-center gap-2.5 text-xs text-[#F7F3EB]/50 font-sans">
                  <Heart className="w-5 h-5 text-[#C9A45C] animate-pulse" />
                  <span>All applicants receive custom certified badges, official uniforms, and travel stipends.</span>
                </div>
              </div>

              {/* Right Side: Form Inputs */}
              <div className="lg:col-span-7 p-8 sm:p-10 text-left">
                {error && (
                  <div className="mb-6 p-4 bg-red-950/40 border border-red-500/50 rounded flex items-center gap-2 text-xs text-red-200">
                    <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleApply} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Your Name *</label>
                      <input
                        id="input-vol-name"
                        type="text"
                        placeholder="Arjun Joshi"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Email Address *</label>
                      <input
                        id="input-vol-email"
                        type="email"
                        placeholder="arjun.j@gmail.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Mobile Number *</label>
                      <input
                        id="input-vol-phone"
                        type="tel"
                        placeholder="9610565657"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB] font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">District (Rajasthan) *</label>
                      <input
                        id="input-vol-district"
                        type="text"
                        placeholder="e.g. Udaipur, Jodhpur, Jaipur"
                        required
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Previous coordination details or notes</label>
                    <textarea
                      id="input-vol-exp"
                      rows={3}
                      placeholder="List any past volunteer coordinates, youth program coordination, spiritual assemblies, or why you are eager to render support."
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                    />
                  </div>

                  <button
                    id="btn-vol-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#121212] hover:bg-[#0F4C3A] hover:text-[#F7F3EB] text-[#C9A45C] border border-[#C9A45C] text-xs font-sans font-bold tracking-[0.2em] rounded uppercase transition-all cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting Application...' : `SUBMIT REGISTRATION AS ${role.toUpperCase()}`}
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="volunteer-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#121212] border border-[#C9A45C]/35 rounded p-12 max-w-2xl mx-auto shadow-2xl text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#0F4C3A]/30 border border-[#C9A45C]/55 flex items-center justify-center mx-auto text-[#C9A45C] mb-6">
                <CheckCircle className="w-8 h-8 text-[#C9A45C]" />
              </div>
              <h3 className="text-2xl font-serif font-black text-[#F7F3EB] uppercase tracking-wide mb-3">
                APPLICATION SUBMITTED SUCCESSFULLY!
              </h3>
              <p className="text-xs text-[#C9A45C] tracking-[0.15em] font-sans uppercase mb-6">
                Welcome to the Hanumat Rhythm Committee
              </p>
              <p className="text-xs sm:text-sm text-[#F7F3EB]/70 font-sans leading-relaxed mb-8">
                Your application has been logged safely in the registry. Our District Coordinator Secretariat will review your location detail (<strong className="text-[#F7F3EB]">{district}</strong>) and contact you shortly on WhatsApp (<strong className="text-[#F7F3EB]">{phone}</strong>) or email.
              </p>
              <button
                id="btn-vol-reset"
                onClick={() => {
                  setSuccess(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setDistrict('');
                  setExperience('');
                }}
                className="px-8 py-3.5 bg-black hover:bg-[#C9A45C] text-[#C9A45C] hover:text-[#121212] border border-[#C9A45C]/40 text-xs font-sans font-semibold tracking-widest uppercase transition-all scroll-smooth cursor-pointer"
              >
                Apply for Another District
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
