import { 
  Shield, 
  Bug, 
  MousePointer2, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight, 
  Zap, 
  Leaf, 
  Award, 
  Users, 
  Calendar,
  Search,
  Camera,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Smartphone,
  Monitor
} from 'lucide-react';

export interface PestType {
  id: string;
  name: string;
  icon: any;
  description: string;
  priceRange: string;
  signs: string[];
}

export const PEST_TYPES: PestType[] = [
  { 
    id: 'raccoons', 
    name: 'Raccoons', 
    icon: MousePointer2, 
    description: 'Humane removal and attic exclusion for raccoons.', 
    priceRange: '$199 - $399',
    signs: ['Noises in attic', 'Tipped trash cans', 'Damage to shingles']
  },
  { 
    id: 'squirrels', 
    name: 'Squirrels', 
    icon: MousePointer2, 
    description: 'Exclusion and trapping for squirrels in attics and walls.', 
    priceRange: '$149 - $299',
    signs: ['Scurrying sounds', 'Chewed wires', 'Small entry holes']
  },
  { 
    id: 'skunks', 
    name: 'Skunks', 
    icon: Shield, 
    description: 'Safe removal and under-deck exclusion for skunks.', 
    priceRange: '$179 - $349',
    signs: ['Strong odor', 'Digging in lawn', 'Burrows under structures']
  },
  { 
    id: 'rodents', 
    name: 'Rodents', 
    icon: MousePointer2, 
    description: 'Mice and rats removal and exclusion services.', 
    priceRange: '$129 - $249',
    signs: ['Droppings', 'Gnaw marks', 'Scratching noises']
  },
  { 
    id: 'ants', 
    name: 'Ants', 
    icon: Bug, 
    description: 'Common house ants, carpenter ants, and fire ants.', 
    priceRange: '$89 - $149',
    signs: ['Visible trails', 'Sawdust-like piles', 'Small holes in wood']
  },
  { 
    id: 'cockroaches', 
    name: 'Cockroaches', 
    icon: Bug, 
    description: 'German, American, and Oriental roach control.', 
    priceRange: '$99 - $189',
    signs: ['Oily smell', 'Egg casings', 'Small black specks']
  }
];

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Humane Wildlife Removal: What You Need to Know',
    excerpt: 'Discover the importance of humane exclusion methods for raccoons and squirrels in the Gatineau area.',
    category: 'Guides',
    date: 'March 1, 2026',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    title: 'Spring Wildlife Prevention Checklist',
    excerpt: 'Keep your home safe this spring by following our comprehensive wildlife prevention guide.',
    category: 'Prevention',
    date: 'Feb 24, 2026',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400'
  }
];

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Jean-Pierre L.',
    location: 'Gatineau, QC',
    rating: 5,
    text: 'Capital Wildlife Control was amazing. They removed a raccoon family from my attic humanely and sealed all entry points. Highly recommend!',
    date: '2 weeks ago'
  },
  {
    id: '2',
    name: 'Sarah M.',
    location: 'Ottawa, ON',
    rating: 5,
    text: 'Fast response and very professional. They handled a squirrel problem in our walls quickly and efficiently. Great service!',
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Marc A.',
    location: 'Aylmer, QC',
    rating: 5,
    text: 'Very satisfied with the skunk removal. They were discreet and professional. No more smell under the deck!',
    date: '3 weeks ago'
  },
  {
    id: '4',
    name: 'Emily W.',
    location: 'Kanata, ON',
    rating: 5,
    text: 'Excellent communication and fair pricing. The team was very knowledgeable and respectful of our property.',
    date: '2 months ago'
  }
];
