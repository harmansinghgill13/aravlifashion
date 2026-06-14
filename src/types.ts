export type EventCategory = 'fashion' | 'cultural' | 'spiritual' | 'corporate';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  venue: string;
  image: string;
  description: string;
  totalSeats: number;
  seatsBooked: number;
  highlightText?: string;
  isFeatured?: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  phone: string;
  ticketsCount: number;
  createdAt: string;
  qrCode: string; // unique ID used to make visual pass QR
  ticketType: 'VIP' | 'Regular' | 'Executive';
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'volunteer' | 'coordinator' | 'district_head';
  district: string;
  state: string;
  experience: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface PartnerApplication {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  type: 'franchise' | 'sponsor' | 'vendor' | 'artist';
  proposal: string;
  createdAt: string;
  status: 'pending' | 'reviewed' | 'accepted';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: EventCategory;
  image: string;
  videoUrl?: string; // option for highlight reel
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
}

export interface MediaArticle {
  id: string;
  publication: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  link?: string;
}
