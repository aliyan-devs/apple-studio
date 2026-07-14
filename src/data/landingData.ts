import { Product, Feature, Stat, Testimonial } from '../types';
import iphoneImg from '../assets/images/iphone_14_pro_max_permanent_1784066996578.jpg';
import appleWatchImg from '../assets/images/apple_watch_series_8_permanent_1784067197291.jpg';
import ipadProImg from '../assets/images/ipad_pro_permanent_1784067298244.jpg';

export const NAV_LINKS = [
  { label: 'Store', href: '#products' },
  { label: 'Only on Apple', href: '#features' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'phone',
    name: 'iPhone 14 Pro Max',
    tagline: 'Pro. Beyond.',
    description: 'Crafted with aerospace-grade titanium and an advanced Super Retina XDR display. Re-engineered to feature a highly-coveted space gray chassis, triple-lens pro camera system, and the ground-breaking Dynamic Island.',
    image: iphoneImg,
    category: 'Mobile Devices',
    price: '$1,099',
    colorway: 'Space Gray Titanium',
    specs: [
      { label: 'Chassis', value: 'Aerospace Grade-5 Titanium' },
      { label: 'Display', value: '6.7” Super Retina OLED, 120Hz' },
      { label: 'Processor', value: 'A16 Bionic Neural Fusion' },
      { label: 'Battery', value: '38-hour Smart Reserve Capacity' },
      { label: 'Finish', value: 'Satin Sandblasted Glass' }
    ]
  },
  {
    id: 'watch',
    name: 'Apple Watch Series 8',
    tagline: 'A healthy leap ahead.',
    description: 'A physical testament to modern health tracking and craftsmanship. Featuring an always-on display, crash detection, temperature sensing, and advanced workout insights.',
    image: appleWatchImg,
    category: 'Wearables',
    price: '$549',
    colorway: 'Starlight Cream & Silver',
    specs: [
      { label: 'Casing', value: '44mm Monolithic Titanium Frame' },
      { label: 'Bezel', value: 'Micro-polished Diamond Dust Accent' },
      { label: 'Sensors', value: 'Bio-Sync Thermal Array' },
      { label: 'Strap', value: 'Hypoallergenic Organic Fluoroelastomer' },
      { label: 'Waterproof', value: 'WR50 Deep Hydrostatic Rating' }
    ]
  },
  {
    id: 'tablet',
    name: 'iPad Pro',
    tagline: 'Supercharged by M2.',
    description: 'With astonishing performance, superfast wireless connectivity, and next-generation Apple Pencil experience. iPad Pro is the ultimate expression of computing.',
    image: ipadProImg,
    category: 'Computing & Art',
    price: '$899',
    colorway: 'Space Gray with Apple Pencil',
    specs: [
      { label: 'Profile', value: '4.8mm Uniform Bezel Width' },
      { label: 'Display', value: '11.2” Infinite Canvas Touchscreen' },
      { label: 'Color Space', value: 'DCI-P3 High-Fidelity Tone Calibration' },
      { label: 'Weight', value: '410 grams' },
      { label: 'Coating', value: 'Anti-reflective Satin-matte Oleophobic Layer' }
    ]
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'cpu',
    title: 'Neural Fusion Chipset',
    description: 'A highly optimized processor utilizing specialized core architectures for fluid gesture-based rendering, rendering visuals instantly at sub-millisecond latencies.',
    iconName: 'Cpu',
    badge: '4nm Technology'
  },
  {
    id: 'glow',
    title: 'Subtle Peach Glow UI',
    description: 'Experience an operating system that syncs perfectly with your circadian rhythm, utilizing elegant warm backlights and ambient blur overlays.',
    iconName: 'Sparkles',
    badge: 'Circadian Sync'
  },
  {
    id: 'security',
    title: 'Zero-Knowledge Biometrics',
    description: 'On-device cryptographic enclaves process spatial thermal gestures locally. Your physical profile never leaves your primary hardware node.',
    iconName: 'Shield'
  },
  {
    id: 'sliders',
    title: 'Haptic Precision Dial',
    description: 'Engineered with custom magnetic resistance, offering tactile notches so subtle they feel like organic physical elements.',
    iconName: 'Sliders'
  },
  {
    id: 'compass',
    title: 'Harmonic Alignment',
    description: 'A beautifully calibrated core sensor array aligning spatial audio elements with the earth’s magnetosphere for absolute immersion.',
    iconName: 'Compass',
    badge: 'Spatial Grounding'
  },
  {
    id: 'infinity',
    title: 'Eco-Satin Recycled Shell',
    description: 'Formed from 100% circular recycled aluminum and biodegradable organic polymers, combining ultra-luxury feel with planet-first values.',
    iconName: 'Infinity'
  }
];

export const STATS: Stat[] = [
  {
    id: 'users',
    value: '24K+',
    label: 'Discerning Patrons',
    description: 'Global visionaries who choose elevated engineering over default noise.'
  },
  {
    id: 'satisfaction',
    value: '99.4%',
    label: 'Aesthetic Approval',
    description: 'Exquisite user sentiment ratings based on build material and tactile feedback.'
  },
  {
    id: 'awards',
    value: '18',
    label: 'Red Dot Awards',
    description: 'Consecutive international awards honoring minimalist technical innovation.'
  },
  {
    id: 'rating',
    value: '4.98★',
    label: 'Global Reviews',
    description: 'Uncompromising score across premium architecture and luxury publications.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Helena Vane',
    role: 'Lead Architect',
    company: 'Aether Collective',
    quote: 'Holding the iPhone 14 Pro feels like holding a piece of carefully carved sculpture. The integration between the physical titanium edge and the sand-glow screen is absolute perfection.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: '2',
    name: 'Marcus Sterling',
    role: 'Principal Designer',
    company: 'Monolith Studio',
    quote: 'The Apple Watch strips away the constant, hyperactive notifications. It centers time as a luxury. Its health tracking capabilities are incredibly comprehensive and life-saving.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: '3',
    name: 'Sora Tanaka',
    role: 'Digital Calligrapher',
    company: 'Nihon Minimal',
    quote: 'With iPad Pro, drawing feels like graphite on heavy linen paper. The bezel-less look and lightweight design make physical tablets of the past look like historical artifacts.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  }
];