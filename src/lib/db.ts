import {
  EventItem,
  Registration,
  VolunteerApplication,
  PartnerApplication,
  GalleryItem,
  BlogPost,
  MediaArticle
} from '../types';

// Import our beautiful dynamic generated assets
export const logoImage = '/images/logo.jpeg';
export const runwayImage = '/images/aravli fashion show 2026 (1).jpeg';
export const posterImage = '/images/aravli fashion show 2026 poster (25).jpeg';
export const dandiyaImage = '/images/aravli dandiya mahotsav (1).jpeg';
export const dandiyaImage10 = '/images/aravli dandiya mahotsav (10).jpeg';
export const dandiyaVideo1 = '/videos/aravli dandiya mahotsav (1).mp4';
export const dandiyaVideo2 = '/videos/aravli dandiya mahotsav (2).mp4';

// --- INITIAL DATASETS ---

const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'fash-2026',
    title: 'Aravli Fashion Show 2026',
    category: 'fashion',
    date: '2026-09-12',
    venue: 'The Grand Palace Resort, Jaipur',
    image: runwayImage,
    description: 'Featuring the full collection: Aravli Fashion Show 2026 (1) and Aravli Fashion Show 2026 poster (25). India\'s premier haute couture spectacle bringing together elite global designers.',
    totalSeats: 1500,
    seatsBooked: 1342,
    highlightText: 'Aravli Fashion Show 2026 (1) & Poster (25) Complete Collection',
    isFeatured: true
  },
  {
    id: 'dand-2026',
    title: 'Aravli Dandiya Mahotsav',
    category: 'cultural',
    date: '2026-10-21',
    venue: 'Sawai Mansingh Indoor Stadium, Jaipur',
    image: dandiyaImage,
    description: 'Experience cinematic highlights with aravli dandiya mahotsav (1).mp4 and (2).mp4. Featuring the complete image gallery including aravli dandiya mahotsav (1) and (10).',
    totalSeats: 12000,
    seatsBooked: 10450,
    highlightText: 'Cinematic Videos (1 & 2) & Traditional Luxury Showcase',
    isFeatured: true
  },
  {
    id: 'hanu-2026',
    title: 'Hanumat Rhythm Festival',
    category: 'spiritual',
    date: '2026-11-05',
    venue: 'Golden Dunes Arena, Jodhpur',
    image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=1200',
    description: 'An expansive collective celebration of divine connection, transcendental percussion, Vedic chants, and a soul-stirring rhythmic spiritual gathering under the Rajasthan stars.',
    totalSeats: 25000,
    seatsBooked: 18230,
    highlightText: 'Hanumat Rhythm Festival – Volunteer & Coordinator Programs Active',
    isFeatured: true
  },
  {
    id: 'corp-2026',
    title: 'Award Shows & Product Launches',
    category: 'corporate',
    date: '2026-12-01',
    venue: 'Rajasthan International Centre, Jaipur',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    description: 'High-end branding, premium production design, and executive artist coordination for elite global Award Shows and Product Launches.',
    totalSeats: 800,
    seatsBooked: 650,
    highlightText: 'Premium Brand Launching & Production Experience'
  }
];

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Grand Runway Show Experience',
    category: 'fashion',
    image: runwayImage,
    description: 'High designer lines walking on the emerald and gold-trimmed couture runway.'
  },
  {
    id: 'gal-2',
    title: 'Star Showstoppers Showcase 2026',
    category: 'fashion',
    image: posterImage,
    description: 'Aravli Fashion Show 2026 poster aesthetic campaign shooting.'
  },
  {
    id: 'gal-3',
    title: 'Cinematic Dandiya Night (Video 1)',
    category: 'cultural',
    image: dandiyaImage10,
    description: 'High-energy cinematic footage from aravli dandiya mahotsav (1).mp4.'
  },
  {
    id: 'gal-4',
    title: 'Rhythmic Grandeur (Video 2)',
    category: 'cultural',
    image: dandiyaImage,
    description: 'Traditional circular dancing captured in aravli dandiya mahotsav (2).mp4.'
  },
  {
    id: 'gal-5',
    title: 'Hanumat Sacred Ragas & Instrumentalists',
    category: 'spiritual',
    image: 'https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?auto=format&fit=crop&q=80&w=800',
    description: 'Devotional multi-instrumentalist classical band live performance.'
  },
  {
    id: 'gal-6',
    title: 'Elite Brand Launching Production',
    category: 'corporate',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800',
    description: 'Atmospheric light designs, 3D mapping stage architecture, and branding.'
  },
  {
    id: 'gal-7',
    title: 'Spiritual Sufi Sangam Gathering',
    category: 'spiritual',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
    description: 'An elegant spiritual classical concert holding traditional candle lit carpets.'
  }
];

const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Redefining Royal Indian Heritage in Contemporary Fashion Shows',
    category: 'Fashion Industry',
    date: 'June 10, 2026',
    readTime: '6 min read',
    excerpt: 'How modern Indian designers are reviving hand-loom crafts, pure gold brocades, and showcasing them on ultra-modern cinematic runways...',
    content: 'The contemporary Indian high-fashion landscape is witnessing a glorious renaissance where ancestral craftsmanship is married with digital, high-intensity show production. At Aravli Events, we believe a fashion collection reaches its emotional peak only when framed by custom-crafted stage projections, pristine acoustics, and dramatic light architectures that tell the story of the threads.',
    image: runwayImage
  },
  {
    id: 'blog-2',
    title: 'The Art of Producing Large-Scale Multi-City Garba Celebrations',
    category: 'Event Trends',
    date: 'May 28, 2026',
    readTime: '9 min read',
    excerpt: 'Behind-the-scenes look at coordinating security, acoustics, ticketing, and traditional design for crowds exceeding 20,000 dancers...',
    content: 'Hosting a mass gathering like the Aravli Dandiya Mahotsav requires a perfect union of logistics and cultural soul. Crowd flow modeling, robust RFID/QR ticketing, multi-channel sound systems that prevent reverberation loops, and traditional thematic mandapams are all crucial. In this piece, our production director breaks down how we ensure safe, high-end grandeur.',
    image: dandiyaImage
  },
  {
    id: 'blog-3',
    title: 'Why Premium Corporate Brands Prefer Experiential Launch Storytelling',
    category: 'Corporate Event Strategy',
    date: 'April 15, 2026',
    readTime: '5 min read',
    excerpt: 'Standard slides are dead. Learn how immersive projection mapping and luxury live experiences boost immediate brand valuation...',
    content: 'Today\'s luxury consumers and partners seek visceral brand experiences rather than informational briefs. By combining dynamic kinetic art, custom scent diffusion, and tailored high-fidelity stage design, we turn corporate announcements into emotional milestones.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  }
];

const DEFAULT_MEDIA: MediaArticle[] = [
  {
    id: 'med-1',
    publication: 'Vogue India Cover Story',
    title: 'Aravli Events Brings Futuristic Regal Elegance to the Traditional Ramp',
    date: 'March 2026',
    excerpt: 'Vogue reviews the unprecedented luxury production design of the Jaipur runway: "A magnificent structural achievement where antique gold motifs and smart digital lighting merge seamlessly."',
    image: posterImage
  },
  {
    id: 'med-2',
    publication: 'The Times Cultural Supplement',
    title: 'Scaling Sacred Beats: The Phenomenon of Hanumat Rhythm Festival',
    date: 'May 2026',
    excerpt: 'An inside feature on how Aravli Events established Jodhpur\'s ultimate spiritual rhythmic assembly, setting new milestones in safety, volunteer training, and flawless stage technology.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
  }
];

// --- STORAGE IMPLEMENTATION ---

const KEYS = {
  events: 'aravli_events',
  registrations: 'aravli_registrations',
  volunteers: 'aravli_volunteers',
  partners: 'aravli_partners',
};

const getStorageItem = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Error reading from localStorage key ${key}:`, error);
    return defaultValue;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Error writing to localStorage key ${key}:`, error);
  }
};

export const getEvents = (): EventItem[] => {
  return getStorageItem<EventItem[]>(KEYS.events, DEFAULT_EVENTS);
};

export const saveEvent = (event: EventItem): void => {
  const current = getEvents();
  const index = current.findIndex(e => e.id === event.id);
  if (index >= 0) {
    current[index] = event;
  } else {
    current.push(event);
  }
  setStorageItem(KEYS.events, current);
};

export const deleteEvent = (id: string): void => {
  const current = getEvents();
  const filtered = current.filter(e => e.id !== id);
  setStorageItem(KEYS.events, filtered);
};

export const getRegistrations = (): Registration[] => {
  return getStorageItem<Registration[]>(KEYS.registrations, []);
};

export const registerForEvent = (registration: Omit<Registration, 'id' | 'createdAt' | 'qrCode'>): Registration => {
  const id = `reg-${Math.random().toString(36).substr(2, 9)}`;
  const qrCode = `ARAVLI-PASS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const newReg: Registration = {
    ...registration,
    id,
    createdAt: new Date().toISOString(),
    qrCode
  };

  const current = getRegistrations();
  current.push(newReg);
  setStorageItem(KEYS.registrations, current);

  // Update Event seats count
  const events = getEvents();
  const eventIdx = events.findIndex(e => e.id === registration.eventId);
  if (eventIdx >= 0) {
    events[eventIdx].seatsBooked = Math.min(
      events[eventIdx].totalSeats,
      events[eventIdx].seatsBooked + registration.ticketsCount
    );
    setStorageItem(KEYS.events, events);
  }

  return newReg;
};

export const getVolunteers = (): VolunteerApplication[] => {
  return getStorageItem<VolunteerApplication[]>(KEYS.volunteers, []);
};

export const applyAsVolunteer = (app: Omit<VolunteerApplication, 'id' | 'createdAt' | 'status'>): VolunteerApplication => {
  const id = `vol-${Math.random().toString(36).substr(2, 9)}`;
  const newApp: VolunteerApplication = {
    ...app,
    id,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  const current = getVolunteers();
  current.push(newApp);
  setStorageItem(KEYS.volunteers, current);
  return newApp;
};

export const updateVolunteerStatus = (id: string, status: 'approved' | 'rejected'): void => {
  const current = getVolunteers();
  const idx = current.findIndex(v => v.id === id);
  if (idx >= 0) {
    current[idx].status = status;
    setStorageItem(KEYS.volunteers, current);
  }
};

export const getPartners = (): PartnerApplication[] => {
  return getStorageItem<PartnerApplication[]>(KEYS.partners, []);
};

export const applyAsPartner = (app: Omit<PartnerApplication, 'id' | 'createdAt' | 'status'>): PartnerApplication => {
  const id = `prt-${Math.random().toString(36).substr(2, 9)}`;
  const newApp: PartnerApplication = {
    ...app,
    id,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  const current = getPartners();
  current.push(newApp);
  setStorageItem(KEYS.partners, current);
  return newApp;
};

export const updatePartnerStatus = (id: string, status: 'reviewed' | 'accepted'): void => {
  const current = getPartners();
  const idx = current.findIndex(p => p.id === id);
  if (idx >= 0) {
    current[idx].status = status;
    setStorageItem(KEYS.partners, current);
  }
};

export const getGallery = (): GalleryItem[] => {
  return DEFAULT_GALLERY;
};

export const getBlogs = (): BlogPost[] => {
  return DEFAULT_BLOGS;
};

export const getMedia = (): MediaArticle[] => {
  return DEFAULT_MEDIA;
};
