import all from '../data/reviews.json';

export interface Review { name: string; text: string; date: string; reply?: string | null }

// Reviews that name another company are left off the site.
const exclude = new Set(['Brian Eggleston']);
export const reviews: Review[] = (all as Review[]).filter((r) => !exclude.has(r.name));

const featuredNames = ['Stephanie Scheffler', 'Steve Chau', 'Jennifer Linares', 'MERIN', 'Jeffrey Willis', 'Mansor Jaber', 'Lisa P. Kyle', 'Marina Calzada-Hernandez'];
export const featured: Review[] = featuredNames.map((n) => reviews.find((r) => r.name === n)!).filter(Boolean);

export const reviewsMentioning = (words: string[], limit = 3): Review[] =>
  reviews.filter((r) => r.text.length > 80 && words.some((w) => r.text.toLowerCase().includes(w))).slice(0, limit);
