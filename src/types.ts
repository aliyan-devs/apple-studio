export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  price: string;
  colorway: string;
  specs: { label: string; value: string }[];
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: 'Cpu' | 'Sparkles' | 'Shield' | 'Sliders' | 'Compass' | 'Infinity';
  badge?: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}
