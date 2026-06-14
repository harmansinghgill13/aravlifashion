import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, ShieldCheck, CheckCircle, Mail, Phone, Building2, Terminal, Info, Users, ArrowUpRight } from 'lucide-react';
import { applyAsPartner } from '../lib/db';

export default function PartnershipForm() {
  const [type, setType] = useState<'franchise' | 'sponsor' | 'vendor' | 'artist'>('franchise');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [proposal, setProposal] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) return setError('Please specify your name.');
    if (!companyName.trim()) return setError('Please specify your corporate / brand name.');
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email address.');
    if (!phone.trim() || phone.length < 8) return setError('Please specify a valid mobile number.');

    setIsSubmitting(true);
    try {
      applyAsPartner({
        name,
        companyName,
        email,
        phone,
        type,
        proposal: proposal.trim() || 'Excited to discuss joint business alignments with Aravali.'
      });
      setSuccess(true);
    } catch (err) {
      setError('Alignment request failed. Please email standard business addresses.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const opportunities = [
    {
      id: 'franchise',
      title: 'FRANCHISE INITIATIVE',
      icon: Landmark,
      features: ['Full brand copyright access', "Complete logistical playbooks", 'National database coordination'],
      highlight: 'High Brand Valuation yield'
    },
    {
      id: 'sponsor',
      title: 'BRAND SPONSORSHIP',
      icon: Users,
      features: ['Mass visual banner projection', 'Elite VIP lounge inclusion', 'Press & TV logo integrations'],
      highlight: 'Vogue & Times Magazine coverage'
    },
    {
      id: 'vendor',
      title: 'VENDOR SHOWCASE',
      icon: Building2,
      features: ['Heavy food stall placement', 'Cultural artifacts placement', 'Craftsman presentation slots'],
      highlight: 'Direct mass consumer reach'
    }
  ];

  return (
    <div id="partners" className="bg-[#121212] py-24 border-b border-[#C9A45C]/10 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#0F4C3A]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#C9A45C] tracking-[0.3em] uppercase font-bold block mb-2">
            PARTNERS & FRANCHISE PROPOSALS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase">
            SCALE UNRIVALED MAJESTY
          </h2>
          <p className="text-xs sm:text-sm text-[#F7F3EB]/60 font-sans leading-relaxed mt-4">
            Become a cornerstone of India\'s ultimate entertainment empire. Submit franchise applications or brand sponsor requests below.
          </p>
        </div>

        {/* 3 Columns details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {opportunities.map((opp) => {
            const IconComponent = opp.icon;
            return (
              <div
                key={opp.id}
                onClick={() => setType(opp.id as any)}
                className={`p-8 rounded border text-left cursor-pointer transition-all ${
                  type === opp.id
                    ? 'bg-[#0F4C3A]/20 border-[#C9A45C] shadow-xl'
                    : 'bg-black/40 border-[#C9A45C]/10 hover:border-[#C9A45C]/40'
                }`}
              >
                <div className="w-12 h-12 rounded bg-black border border-[#C9A45C]/30 flex items-center justify-center text-[#C9A45C] mb-6">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#F7F3EB] tracking-wider uppercase mb-1.5">
                  {opp.title}
                </h3>
                <span className="text-[9px] font-mono font-bold tracking-widest text-[#C9A45C] block uppercase mb-4">
                  {opp.highlight}
                </span>
                
                <ul className="space-y-2 border-t border-[#F7F3EB]/10 pt-4 text-xs font-sans text-[#F7F3EB]/70">
                  {opp.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#C9A45C]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Registration proposal Form */}
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="partner-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#121212] border border-[#C9A45C]/25 rounded p-8 sm:p-12 max-w-4xl mx-auto shadow-2xl text-left"
            >
              <h3 className="font-serif text-lg font-black text-[#F7F3EB] uppercase tracking-wider mb-6 pb-3 border-b border-[#C9A45C]/15 flex items-center justify-between">
                <span>SUBMIT PROPOSALS FOR: {type.toUpperCase()}</span>
                <span className="text-[10px] text-[#C9A45C] font-mono italic">Secure business routing</span>
              </h3>

              {error && (
                <div className="mb-6 p-4 bg-red-950/40 border border-red-500/50 rounded text-xs text-red-200">
                  {error}
                </div>
              )}

              <form onSubmit={handleApply} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Contact Name *</label>
                    <input
                      id="input-pt-name"
                      type="text"
                      placeholder="Vikramaditya Roy"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Corporate / Entity Name *</label>
                    <input
                      id="input-pt-corp"
                      type="text"
                      placeholder="Royalty Brands Limited"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Business Email Address *</label>
                    <input
                      id="input-pt-email"
                      type="email"
                      placeholder="corporate@royaltybrands.in"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Direct phone *</label>
                    <input
                      id="input-pt-phone"
                      type="tel"
                      placeholder="9610565657"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-sans font-bold text-[#C9A45C] tracking-wider uppercase mb-1.5">Draft Alignment Proposal / Questions</label>
                  <textarea
                    id="input-pt-prop"
                    rows={4}
                    placeholder="Provide a general description of your regional franchise model coordinates, proposed sponsorship volumes, or preferred vendor options."
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-4 py-3 text-xs sm:text-sm text-[#F7F3EB]"
                  />
                </div>

                <button
                  id="btn-pt-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#0F4C3A] hover:bg-[#C9A45C] text-[#F7F3EB] hover:text-[#121212] border border-[#C9A45C]/40 text-xs font-sans font-bold tracking-[0.2em] rounded uppercase transition-all cursor-pointer"
                >
                  {isSubmitting ? 'Processing Submission...' : `SUBMIT OFFICIAL ${type.toUpperCase()} REQUEST`}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="partner-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#121212] border border-[#C9A45C]/35 rounded p-12 max-w-2xl mx-auto shadow-2xl text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#0F4C3A]/30 border border-[#C9A45C]/55 flex items-center justify-center mx-auto text-[#C9A45C] mb-6">
                <CheckCircle className="w-8 h-8 text-[#C9A45C]" />
              </div>
              <h3 className="text-2xl font-serif font-black text-[#F7F3EB] uppercase tracking-wide mb-3">
                PROPOSAL SUBMITTED SUCCESSFULLY!
              </h3>
              <p className="text-xs text-[#C9A45C] tracking-[0.15em] font-sans uppercase mb-6">
                Aravali Events Strategic partnership center
              </p>
              <p className="text-xs sm:text-sm text-[#F7F3EB]/70 font-sans leading-relaxed mb-8">
                Your proposal has been securely logged on our regional coordinator desks. The Executive Director of franchise structures will contact <strong className="text-[#F7F3EB]">{name}</strong> at <strong className="text-[#F7F3EB]">{email}</strong> within 48 business hours.
              </p>
              <button
                id="btn-pt-reset"
                onClick={() => {
                  setSuccess(false);
                  setName('');
                  setCompanyName('');
                  setEmail('');
                  setPhone('');
                  setProposal('');
                }}
                className="px-8 py-3.5 bg-black hover:bg-[#C9A45C] text-[#C9A45C] hover:text-[#121212] border border-[#C9A45C]/40 text-xs font-sans font-semibold tracking-widest uppercase transition-all cursor-pointer"
              >
                Submit Alternative Proposal
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
