import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  Users,
  Ticket,
  Clock,
  CheckCircle,
  XCircle,
  PlusCircle,
  Trash2,
  Download,
  Award,
  Calendar,
  Sparkles,
  MapPin,
  ClipboardList,
  Info
} from 'lucide-react';
import { EventItem, Registration, VolunteerApplication, PartnerApplication } from '../types';

interface DashboardProps {
  events: EventItem[];
  registrations: Registration[];
  volunteers: VolunteerApplication[];
  partners: PartnerApplication[];
  onAddEvent: (newEvent: EventItem) => void;
  onDeleteEvent: (id: string) => void;
  onUpdateVolunteerStatus: (id: string, status: 'approved' | 'rejected') => void;
  onUpdatePartnerStatus: (id: string, status: 'reviewed' | 'accepted') => void;
  onClose: () => void;
}

type TabType = 'registrations' | 'volunteers' | 'partners' | 'events';

export default function Dashboard({
  events,
  registrations,
  volunteers,
  partners,
  onAddEvent,
  onDeleteEvent,
  onUpdateVolunteerStatus,
  onUpdatePartnerStatus,
  onClose
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('registrations');
  
  // Custom Event state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'fashion' | 'cultural' | 'spiritual' | 'corporate'>('fashion');
  const [newDate, setNewDate] = useState('');
  const [newVenue, setNewVenue] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSeats, setNewSeats] = useState(1000);
  const [newImage, setNewImage] = useState('');
  
  const [formErr, setFormErr] = useState('');
  const [formSucess, setFormSuccess] = useState(false);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr('');
    setFormSuccess(false);

    if (!newTitle.trim()) return setFormErr('Please specify event title.');
    if (!newDate) return setFormErr('Please select a valid event date.');
    if (!newVenue.trim()) return setFormErr('Please state event venue.');
    if (!newDesc.trim()) return setFormErr('Please write short event details.');

    const placeholderImages = {
      fashion: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200',
      cultural: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
      spiritual: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=1200',
      corporate: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200'
    };

    const newEvt: EventItem = {
      id: `evt-${Math.random().toString(36).substr(2, 9)}`,
      title: newTitle.toUpperCase(),
      category: newCategory,
      date: newDate,
      venue: newVenue,
      image: newImage.trim() || placeholderImages[newCategory],
      description: newDesc,
      totalSeats: Number(newSeats),
      seatsBooked: 0
    };

    onAddEvent(newEvt);
    setFormSuccess(true);
    
    // Clear Form inputs
    setNewTitle('');
    setNewDate('');
    setNewVenue('');
    setNewDesc('');
    setNewImage('');
  };

  const downloadCSV = (title: string, data: any[]) => {
    if (data.length === 0) return;
    const arrayKeys = Object.keys(data[0]);
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += arrayKeys.join(",") + "\n";
    data.forEach(item => {
      let row = arrayKeys.map(key => `"${String(item[key] || '').replace(/"/g, '""')}"`);
      csvContent += row.join(",") + "\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${title.toLowerCase()}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="admin-management-panel" className="bg-[#121212] min-h-[600px] border border-[#C9A45C]/35 rounded overflow-hidden shadow-2xl relative text-left">
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#0F4C3A]/5 to-transparent pointer-events-none" />

      {/* Admin Panel Header */}
      <div className="bg-[#121212] border-b border-[#C9A45C]/20 p-8 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div>
          <span className="text-[10px] text-[#C9A45C] tracking-[0.25em] uppercase font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Executive Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-wide text-[#F7F3EB] uppercase mt-1">
            ADMIN & LOGISTICS CONCIERGE
          </h2>
        </div>
        
        <button
          id="btn-close-admin"
          onClick={onClose}
          className="px-4 py-2 border border-[#C9A45C] text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#121212] text-xs font-sans font-semibold tracking-wider uppercase rounded transition-all cursor-pointer"
        >
          Exit Panel
        </button>
      </div>

      {/* Analytics Counter Row */}
      <div id="admin-analytics-grid" className="p-8 sm:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-[#F7F3EB]/10 relative z-10 bg-black/40">
        <div className="p-4 bg-black/80 border border-[#C9A45C]/15 rounded flex items-center gap-3">
          <Ticket className="w-5 h-5 text-[#C9A45C]" />
          <div>
            <span className="block text-lg font-mono font-bold text-[#F7F3EB]">{registrations.length}</span>
            <span className="text-[9px] text-[#F7F3EB]/60 uppercase tracking-widest block">Booked Entry Passes</span>
          </div>
        </div>
        
        <div className="p-4 bg-black/80 border border-[#C9A45C]/15 rounded flex items-center gap-3">
          <Users className="w-5 h-5 text-[#C9A45C]" />
          <div>
            <span className="block text-lg font-mono font-bold text-[#F7F3EB]">{volunteers.length}</span>
            <span className="text-[9px] text-[#F7F3EB]/60 uppercase tracking-widest block">Volunteers Active</span>
          </div>
        </div>

        <div className="p-4 bg-black/80 border border-[#C9A45C]/15 rounded flex items-center gap-3">
          <Award className="w-5 h-5 text-[#C9A45C]" />
          <div>
            <span className="block text-lg font-mono font-bold text-[#F7F3EB]">{partners.length}</span>
            <span className="text-[9px] text-[#F7F3EB]/60 uppercase tracking-widest block">Partner Proposals</span>
          </div>
        </div>

        <div className="p-4 bg-black/80 border border-[#C9A45C]/15 rounded flex items-center gap-3">
          <Calendar className="w-5 h-5 text-[#C9A45C]" />
          <div>
            <span className="block text-lg font-mono font-bold text-[#F7F3EB]">{events.length}</span>
            <span className="text-[9px] text-[#F7F3EB]/60 uppercase tracking-widest block">Total Active Galas</span>
          </div>
        </div>
      </div>

      {/* Tabs list menu */}
      <div className="p-8 sm:px-12 flex flex-wrap gap-2 border-b border-[#F7F3EB]/10">
        {[
          { id: 'registrations', label: `Registrations (${registrations.length})` },
          { id: 'volunteers', label: `Volunteers (${volunteers.length})` },
          { id: 'partners', label: `Partners (${partners.length})` },
          { id: 'events', label: 'Dynamic Event Desk' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`btn-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 border text-[10px] font-sans font-bold tracking-widest uppercase transition-all rounded cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#C9A45C] text-[#121212] border-[#C9A45C]'
                : 'bg-transparent text-[#C9A45C] border-[#C9A45C]/30 hover:bg-[#C9A45C]/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panel Body container */}
      <div className="p-8 sm:p-12 min-h-[400px]">
        
        {/* --- BOOKINGS / REGISTRATIONS TAB --- */}
        {activeTab === 'registrations' && (
          <div id="tab-registrations" className="space-y-6">
            <div className="flex justify-between items-center bg-black/50 p-4 border border-[#C9A45C]/15 rounded">
              <div className="flex items-center gap-2 text-xs text-[#F7F3EB]">
                <ClipboardList className="w-4 h-4 text-[#C9A45C]" />
                <span>Guest Admission Records List</span>
              </div>
              <button
                id="btn-export-reg-csv"
                onClick={() => downloadCSV('aravli_passengers', registrations)}
                disabled={registrations.length === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#C9A45C]/40 hover:border-[#C9A45C] text-[#C9A45C] hover:text-[#F7F3EB] text-[10px] font-mono tracking-wider uppercase transition-colors rounded cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {registrations.length === 0 ? (
              <div className="p-16 border border-dashed border-[#C9A45C]/20 rounded text-center text-xs text-[#F7F3EB]/40 font-mono">
                NO ACTIVE REGISTRATION LOGS FOUND UNDER LOCAL STORAGE STATE.
              </div>
            ) : (
              <div className="overflow-x-auto rounded border border-[#C9A45C]/15">
                <table className="w-full text-left text-xs font-sans text-[#F7F3EB]/80 bg-black/60">
                  <thead className="bg-[#121212] border-b border-[#C9A45C]/20 text-[10px] font-mono text-[#C9A45C] uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">GUEST INFO</th>
                      <th className="px-6 py-4">CONTACT CHANNELS</th>
                      <th className="px-6 py-4">CHOSEN TARGET EVENT</th>
                      <th className="px-6 py-4">TIER</th>
                      <th className="px-6 py-4">QTY</th>
                      <th className="px-6 py-4">QR CODE PASS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F7F3EB]/10 font-mono text-[11px]">
                    {registrations.map(reg => (
                      <tr key={reg.id} className="hover:bg-black/85 transition-colors">
                        <td className="px-6 py-4 font-sans font-bold text-[#F7F3EB]">{reg.name}</td>
                        <td className="px-6 py-4">
                          <p className="font-sans">{reg.email}</p>
                          <p className="text-[#C9A45C]/90">📱 +91 {reg.phone}</p>
                        </td>
                        <td className="px-6 py-4 font-sans text-[#F7F3EB]/90 max-w-[200px] truncate">{reg.eventTitle}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            reg.ticketType === 'VIP' ? 'bg-[#C9A45C] text-[#121212]' : 'bg-[#0F4C3A]/20 text-[#C9A45C]'
                          }`}>
                            {reg.ticketType}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold">{reg.ticketsCount}</td>
                        <td className="px-6 py-4 text-[#C9A45C]">{reg.qrCode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* --- VOLUNTEERS TAB --- */}
        {activeTab === 'volunteers' && (
          <div id="tab-volunteers" className="space-y-6">
            <div className="flex justify-between items-center bg-black/50 p-4 border border-[#C9A45C]/15 rounded">
              <span className="text-xs text-[#F7F3EB]">Hanumat Rhythm Volunteer Secretariat</span>
              <button
                id="btn-export-vol-csv"
                onClick={() => downloadCSV('aravli_volunteers', volunteers)}
                disabled={volunteers.length === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#C9A45C]/40 hover:border-[#C9A45C] text-[#C9A45C] hover:text-[#F7F3EB] text-[10px] font-mono tracking-wider uppercase transition-colors rounded cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {volunteers.length === 0 ? (
              <div className="p-16 border border-dashed border-[#C9A45C]/20 rounded text-center text-xs text-[#F7F3EB]/40 font-mono">
                NO VOLUNTEER SIGNUPS FOUND IN REGISTER.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {volunteers.map(vol => (
                  <div key={vol.id} className="p-6 bg-black border border-[#C9A45C]/15 hover:border-[#C9A45C]/30 rounded flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 border-b border-[#F7F3EB]/5 pb-3 mb-4">
                        <span className="text-xs font-bold text-[#F7F3EB] font-sans">{vol.name}</span>
                        <span className={`text-[9px] font-mono font-bold uppercase tracking-wider border px-2 py-0.5 rounded ${
                          vol.role === 'district_head' ? 'bg-[#5B0E2D]/40 text-red-200 border-red-800' : 'bg-black text-[#C9A45C] border-[#C9A45C]/35'
                        }`}>
                          {vol.role.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-[#F7F3EB]/70 font-sans mb-4">
                        <p><strong>Email:</strong> {vol.email}</p>
                        <p><strong>Mobile phone:</strong> +91 {vol.phone}</p>
                        <p><strong>Target District:</strong> {vol.district}, {vol.state}</p>
                        <p className="border-t border-[#F7F3EB]/5 pt-2 text-xs italic bg-[#121212] p-2 leading-relaxed">
                          " {vol.experience} "
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F7F3EB]/5 pt-4 text-xs">
                      <span className="text-[10px] font-mono text-[#F7F3EB]/40 uppercase tracking-widest mt-1">Status: {vol.status.toUpperCase()}</span>
                      
                      {vol.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            id={`btn-vol-reject-${vol.id}`}
                            onClick={() => onUpdateVolunteerStatus(vol.id, 'rejected')}
                            className="p-1.5 border border-red-800 hover:bg-red-850/20 text-red-400 rounded cursor-pointer"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                          <button
                            id={`btn-vol-approve-${vol.id}`}
                            onClick={() => onUpdateVolunteerStatus(vol.id, 'approved')}
                            className="p-1.5 border border-[#0F4C3A] hover:bg-[#0F4C3A]/25 text-[#C9A45C] rounded cursor-pointer"
                            title="Approve"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- PARTNERS TAB --- */}
        {activeTab === 'partners' && (
          <div id="tab-partners" className="space-y-6">
            <div className="flex justify-between items-center bg-black/50 p-4 border border-[#C9A45C]/15 rounded">
              <span className="text-xs text-[#F7F3EB]">Corporate Partnership, Vendor Stall & Franchise requests list</span>
              <button
                id="btn-export-prt-csv"
                onClick={() => downloadCSV('aravli_partners', partners)}
                disabled={partners.length === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#C9A45C]/40 hover:border-[#C9A45C] text-[#C9A45C] hover:text-[#F7F3EB] text-[10px] font-mono tracking-wider uppercase transition-colors rounded cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {partners.length === 0 ? (
              <div className="p-16 border border-dashed border-[#C9A45C]/20 rounded text-center text-xs text-[#F7F3EB]/40 font-mono">
                NO PARTNERSHIP INQUIRIES LOGGED UNDER LOCAL PERSISTENCE.
              </div>
            ) : (
              <div className="space-y-4">
                {partners.map(prt => (
                  <div key={prt.id} className="p-6 bg-black border border-[#C9A45C]/15 rounded flex flex-col md:flex-row justify-between md:items-center gap-6">
                    <div className="text-left font-sans">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-widest bg-[#C9A45C]/10 text-[#C9A45C] border border-[#C9A45C]/20 uppercase">
                          {prt.type}
                        </span>
                        <strong className="text-sm text-[#F7F3EB]">{prt.companyName}</strong>
                        <span className="text-xs text-[#F7F3EB]/40">({prt.name})</span>
                      </div>
                      <div className="text-xs text-[#F7F3EB]/70 space-y-1">
                        <p><strong>Mobile phone Contact:</strong> +91 {prt.phone} | <strong>Email:</strong> {prt.email}</p>
                        <p className="bg-[#121212] p-2 leading-relaxed rounded border border-white/5 font-mono text-[11px] mt-2">
                          proposal: "{prt.proposal}"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0 text-xs">
                      <span className="font-mono text-[#F7F3EB]/30 uppercase text-[9px] mt-1">Status: {prt.status}</span>
                      
                      {prt.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            id={`btn-prt-review-${prt.id}`}
                            onClick={() => onUpdatePartnerStatus(prt.id, 'reviewed')}
                            className="px-3 py-1.5 border border-[#C9A45C]/40 text-xs text-[#C9A45C] hover:bg-[#C9A45C]/10 rounded font-bold cursor-pointer"
                          >
                            Mark Reviewed
                          </button>
                          <button
                            id={`btn-prt-accept-${prt.id}`}
                            onClick={() => onUpdatePartnerStatus(prt.id, 'accepted')}
                            className="px-3 py-1.5 bg-[#0F4C3A] border border-[#C9A45C]/30 text-xs text-[#F7F3EB] rounded font-bold cursor-pointer"
                          >
                            Accept
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- DYNAMIC EVENT CREATION TAB --- */}
        {activeTab === 'events' && (
          <div id="tab-events" className="space-y-8">
            {/* Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Creator Form Col */}
              <div className="lg:col-span-7 bg-black/40 border border-[#C9A45C]/15 rounded p-6 sm:p-8 text-left">
                <h3 className="font-serif text-sm font-bold tracking-widest text-[#C9A45C] uppercase mb-6 pb-2 border-b border-[#C9A45C]/15">
                  LAUNCH NEW DYNAMIC EVENT CALENDAR CARD
                </h3>

                {formErr && (
                  <div className="mb-4 p-3 bg-red-950/40 border border-red-500/50 rounded text-red-200 text-xs text-left">
                    {formErr}
                  </div>
                )}
                
                {formSucess && (
                  <div className="mb-4 p-3 bg-[#0F4C3A]/25 border border-emerald-500/50 rounded text-emerald-200 text-xs text-left flex items-center gap-1.5">
                    <CheckCircle className="w-4.5 h-4.5 text-[#C9A45C]" />
                    <span>Dynamic event successfully launched into local storage state!</span>
                  </div>
                )}

                <form onSubmit={handleCreateEvent} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Event Title *</label>
                    <input
                      id="input-new-title"
                      type="text"
                      placeholder="e.g. RAJASTHAN JEWELLERY FESTIVAL 2026"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Category *</label>
                      <select
                        id="input-new-cat"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as any)}
                        className="w-full bg-black border border-[#C9A45C]/20 rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none cursor-pointer"
                      >
                        <option value="fashion">Fashion Week</option>
                        <option value="cultural">Cultural Festival</option>
                        <option value="spiritual">Spiritual Beat</option>
                        <option value="corporate">Executive Corporate</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Event Date *</label>
                      <input
                        id="input-new-date"
                        type="date"
                        required
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="w-full bg-black border border-[#C9A45C]/20 rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none cursor-pointer font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Total Capacity Tickets *</label>
                      <input
                        id="input-new-seats"
                        type="number"
                        min={10}
                        required
                        value={newSeats}
                        onChange={(e) => setNewSeats(Number(e.target.value))}
                        className="w-full bg-black border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Venue Destination *</label>
                      <input
                        id="input-new-venue"
                        type="text"
                        placeholder="Umaid Bhawan Palace, Jodhpur"
                        required
                        value={newVenue}
                        onChange={(e) => setNewVenue(e.target.value)}
                        className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Background image CDN URL (optional)</label>
                    <input
                      id="input-new-img"
                      type="url"
                      placeholder="https://images.unsplash.com/... or blank for auto"
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-sans font-bold text-[#C9A45C] tracking-wide uppercase mb-1">Event Description Details *</label>
                    <textarea
                      id="input-new-desc"
                      rows={3}
                      placeholder="Detail the celebrity performances, priority designer runways, or spiritual timing assemblies."
                      required
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full bg-black/60 border border-[#C9A45C]/20 focus:border-[#C9A45C] rounded px-3 py-2.5 text-xs text-[#F7F3EB] outline-none font-sans"
                    />
                  </div>

                  <button
                    id="btn-new-evt-submit"
                    type="submit"
                    className="w-full py-3.5 bg-[#0F4C3A] hover:bg-[#C9A45C] hover:text-[#121212] border border-[#C9A45C]/40 hover:border-transparent rounded text-xs font-sans font-bold tracking-[0.2em] uppercase transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <PlusCircle className="w-4.5 h-4.5 text-[#C9A45C] group-hover:text-black" />
                    <span>LAUNCH EVENT CARD</span>
                  </button>
                </form>
              </div>

              {/* Existing Events Col List */}
              <div className="lg:col-span-5 bg-black/40 border border-[#C9A45C]/15 rounded p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-sm font-bold tracking-widest text-[#C9A45C] uppercase mb-6 pb-2 border-b border-[#C9A45C]/15 flex justify-between items-center">
                    <span>LAUNCHED GALA CARDS</span>
                    <span className="text-[9px] text-[#F7F3EB]/40 font-mono">COUNT: {events.length}</span>
                  </h3>

                  <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
                    {events.map((evt) => (
                      <div key={evt.id} className="p-3.5 bg-black/60 border border-white/5 hover:border-[#C9A45C]/30 rounded flex justify-between items-center gap-3">
                        <div className="text-left">
                          <p className="text-xs font-serif font-black text-[#F7F3EB] uppercase truncate max-w-[170px]">{evt.title}</p>
                          <div className="flex gap-2 text-[9px] font-mono text-[#C9A45C] uppercase mt-0.5">
                            <span>{evt.category}</span>
                            <span>•</span>
                            <span>{evt.date}</span>
                          </div>
                        </div>

                        {/* Allowed to delete dynamic ones */}
                        <button
                          id={`btn-del-evt-${evt.id}`}
                          onClick={() => onDeleteEvent(evt.id)}
                          className="p-1.5 border border-red-950 hover:bg-red-950/20 text-red-500 rounded transition-colors cursor-pointer"
                          title="Delete Event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-yellow-950/25 border border-yellow-800/40 text-xs text-yellow-100 flex gap-2.5 rounded text-left leading-relaxed mt-6">
                  <Info className="w-5 h-5 text-[#C9A45C] flex-shrink-0" />
                  <p className="font-sans text-[11px]">
                    Deleting events is permanent. Any guest passes linked to deleted events might lose validation integrity. Handle with caution.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
