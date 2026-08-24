import { Product, Category } from '@/lib/api/types';
import { crawledProducts } from './crawled';

export const categories: Category[] = [
  { slug: 'essentials', name: 'Golf Essentials', tagline: 'Towels, markers, brushes & tees' },
  { slug: 'organization', name: 'Golf Organization', tagline: 'Organizers, storage & pouches' },
  { slug: 'gifts', name: 'Golf Gifts', tagline: 'Curated gifts for every golfer' },
  { slug: 'training', name: 'Golf Training', tagline: 'Putting, swing & alignment tools' },
];

export const colorSwatch: Record<string, string> = {
  Navy: '#1B2A41',
  Camel: '#C99E6A',
  Slate: '#33507A',
  Cream: '#EDE6D6',
};

export const allProducts: Product[] = crawledProducts;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
