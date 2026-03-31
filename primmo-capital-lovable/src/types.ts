export interface KPI {
  label: string;
  value: string;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  city: string;
  region: string;
  image: string;
  typologies: string[];
  priceFrom: number;
  description: string;
  advantages: string[];
  deliveryDate: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Testimonial {
  name: string;
  city: string;
  date?: string;
  rating: number;
  text: string;
  profile: string;
}

export interface FiscalDevice {
  slug: string;
  name: string;
  shortDesc: string;
  icon: string;
  principle: string;
  advantage: string;
  profile: string;
  eligibility: string[];
  content: string;
}
