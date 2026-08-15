export interface Service {
  id: number;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  image: string;
  items_accepted: string[];
  faqs: { q: string; a: string }[];
  featured?: boolean;
}

export interface Review {
  id: number;
  customer_name: string;
  rating: number;
  location: string;
  service?: string;
  comment: string;
  created_at?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface QuotePayload {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  address?: string;
  preferred_date?: string;
  message?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
