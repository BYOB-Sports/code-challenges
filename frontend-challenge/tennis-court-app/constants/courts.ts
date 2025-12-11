export type Court = {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  surface: 'Clay' | 'Grass' | 'Hard';
  price: number;
};

const surfaces: ('Clay' | 'Grass' | 'Hard')[] = ['Clay', 'Grass', 'Hard'];
const locations = ['New York, NY', 'Los Angeles, CA', 'Miami, FL', 'Austin, TX', 'Chicago, IL', 'Seattle, WA', 'San Francisco, CA', 'Boston, MA', 'Denver, CO', 'Phoenix, AZ'];
const images = [
    'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=3270&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=3270&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=3270&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=3270&auto=format&fit=crop'

];

export const generateCourts = (count: number = 60): Court[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    name: `Tennis Court ${i + 1}`,
    location: locations[i % locations.length],
    image: images[i % images.length],
    rating: Number((3 + Math.random() * 2).toFixed(1)),
    reviewCount: Math.floor(Math.random() * 200) + 1,
    description: `A beautiful ${surfaces[i % surfaces.length].toLowerCase()} court located in ${locations[i % locations.length]}. Perfect for players of all levels.`,
    surface: surfaces[i % surfaces.length],
    price: Math.floor(Math.random() * 30) + 10,
  }));
};

export const COURTS = generateCourts();
