export type MenuCategory = 'all' | 'coffee' | 'bakery' | 'breakfast' | 'lunch';

export interface CustomizationOptions {
  sizes?: { name: string; priceExtra: number }[];
  milks?: { name: string; priceExtra: number }[];
  syrups?: { name: string; priceExtra: number }[];
  temperatures?: string[];
  extras?: { name: string; priceExtra: number }[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'bakery' | 'breakfast' | 'lunch';
  description: string;
  price: number;
  image: string;
  tags: ('Popular' | 'Vegan' | 'Gluten-Free' | 'Organic' | 'Nut-Free' | 'House Special')[];
  calories?: number;
  customizableOptions?: CustomizationOptions;
  isFeatured?: boolean;
}

export interface CartItem {
  cartId: string;
  item: MenuItem;
  size?: string;
  milk?: string;
  syrup?: string;
  temperature?: string;
  selectedExtras: string[];
  specialNotes?: string;
  quantity: number;
  unitPrice: number;
}

export interface ReservationDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  partySize: number;
  date: string;
  timeSlot: string;
  seatingArea: 'indoor' | 'patio' | 'window' | 'lounge';
  occasion?: string;
  specialRequests?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  date: string;
  rating: number;
  comment: string;
  verified: boolean;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Coffee Drinks' | 'Fresh Bakery' | 'Breakfast' | 'Interior' | 'Outdoor Seating' | 'Customers' | 'Events';
  imageUrl: string;
  aspectRatio?: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  favoriteItem: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Ordering' | 'Dietary' | 'Catering' | 'Loyalty';
}

export interface GiftCardData {
  code: string;
  amount: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  senderEmail: string;
  message: string;
  theme: 'classic' | 'birthday' | 'thankyou' | 'seasonal';
  createdAt: string;
}

export type PageView =
  | 'home'
  | 'about'
  | 'menu'
  | 'gallery'
  | 'services'
  | 'blog'
  | 'testimonials'
  | 'faqs'
  | 'contact'
  | 'reservation'
  | 'order-online'
  | 'loyalty'
  | 'gift-cards';
