// Every cake here is a real SAN Home Pastries bake: background removed, studio-graded and placed on one shared 4:5 frame
// (same margins, same baseline) from the bakery's own photos. Files: /cakes/<slug>-sm.webp (480x600), -lg.webp (960x1200).
import { priceChart, specials, fixedItems, lowest } from './site';

// `character: true` marks cakes with licensed characters or a celebrity likeness: gallery only, never a hero slide.

export type Occasion = 'themed' | 'doll' | 'milestone' | 'love' | 'floral' | 'choc-fruit' | 'cupcakes';

export interface Cake {
  slug: string;
  name: string;
  occasion: Occasion;
  character?: boolean;
  /** What the estimated "from" price is based on: a size from the chart (judged from the photo) or a list item. */
  basis: Basis;
}

export type Basis = '½ kg' | '1 kg' | '1½ kg' | 'choc-overloaded' | 'fruit-vanilla' | 'white-gold' | 'combo' | 'cupcake-box';

export const occasions: { id: Occasion; label: string }[] = [
  { id: 'themed', label: 'Themed & kids' },
  { id: 'doll', label: 'Doll cakes' },
  { id: 'milestone', label: 'Milestone birthdays' },
  { id: 'love', label: 'Love & anniversary' },
  { id: 'floral', label: 'Floral & elegant' },
  { id: 'choc-fruit', label: 'Chocolate & fruit' },
  { id: 'cupcakes', label: 'Cupcakes' },
];

export const cakes: Cake[] = [
  { slug: 'sixty-gold', name: 'White & gold two-tier, 60th', occasion: 'milestone', basis: 'white-gold' },
  { slug: 'pastel-75', name: 'Pastel two-tier, 75th', occasion: 'milestone', basis: '1½ kg' },
  { slug: 'tuxedo-21', name: 'Tuxedo two-tier, 21st', occasion: 'milestone', basis: '1½ kg' },
  { slug: 'dad-blue', name: 'Blue rosette, 50th for Dad', occasion: 'milestone', basis: '1 kg' },

  { slug: 'saree-doll', name: 'Saree doll cake', occasion: 'doll', basis: '1½ kg' },
  { slug: 'fairy-doll', name: 'Fairy doll cake', occasion: 'doll', basis: '1 kg' },
  { slug: 'lavender-doll', name: 'Lavender rosette doll cake', occasion: 'doll', basis: '1 kg' },

  { slug: 'rose-two-tier', name: 'Fresh-rose two-tier', occasion: 'love', basis: '1½ kg' },
  { slug: 'roses-hearts', name: 'Roses & hearts two-tier', occasion: 'love', basis: '1½ kg' },
  { slug: 'couple-two-tier', name: 'Couple portrait two-tier', occasion: 'love', basis: '1½ kg' },
  { slug: 'choc-anniversary', name: 'Chocolate anniversary cake', occasion: 'love', basis: 'choc-overloaded' },
  { slug: 'pearl-initials', name: 'Pearl initials cake', occasion: 'love', basis: '1 kg' },

  { slug: 'lavender-garden', name: 'Lavender garden cake', occasion: 'floral', basis: '1 kg' },
  { slug: 'sunflower', name: 'Sunflower cake', occasion: 'floral', basis: '1 kg' },
  { slug: 'butterfly-lavender', name: 'Butterfly lavender cake', occasion: 'floral', basis: '1 kg' },
  { slug: 'lavender-script', name: 'Lavender script birthday cake', occasion: 'floral', basis: '1 kg' },
  { slug: 'mom-candle', name: 'Birthday cake for Mom', occasion: 'floral', basis: '1 kg' },
  { slug: 'vaishnavi-pink', name: 'Pink ombré birthday cake', occasion: 'floral', character: true, basis: '1 kg' },

  { slug: 'new-year-choc', name: 'Chocolate New Year cake', occasion: 'choc-fruit', basis: 'choc-overloaded' },
  { slug: 'choc-drip-dad', name: 'Chocolate drip cake for Dad', occasion: 'choc-fruit', basis: 'choc-overloaded' },
  { slug: 'fruit-drip', name: 'Fresh fruit drip cake', occasion: 'choc-fruit', basis: 'fruit-vanilla' },

  { slug: 'rudvik-jungle', name: 'Jungle friends, 2nd birthday', occasion: 'themed', character: true, basis: '1 kg' },
  { slug: 'navya-fairy', name: 'Fairy silhouette cake', occasion: 'themed', basis: '1 kg' },
  { slug: 'sona-pink', name: 'Princess party cake', occasion: 'themed', character: true, basis: '1 kg' },
  { slug: 'minion', name: 'Yellow buddy cake', occasion: 'themed', character: true, basis: '1 kg' },
  { slug: 'spider-combo', name: 'Superhero cake & cupcakes combo', occasion: 'cupcakes', character: true, basis: 'combo' },

  { slug: 'cupcake-box', name: 'Box of 6 cupcakes', occasion: 'cupcakes', basis: 'cupcake-box' },
];

export const bySlug = (slug: string) => cakes.find((c) => c.slug === slug)!;

/** Estimated starting price for a design, with what it covers. */
export function fromPrice(c: Cake): { amount: number; covers: string } {
  const b = c.basis;
  if (b === 'choc-overloaded' || b === 'fruit-vanilla' || b === 'white-gold') {
    const s = specials.find((x) => x.id === b)!;
    return { amount: s.price, covers: s.size ? `${s.size}, ${s.name.toLowerCase()}` : s.name.replace(/ cake$/, '').toLowerCase() };
  }
  if (b === 'combo' || b === 'cupcake-box') {
    const f = fixedItems.find((x) => x.id === b)!;
    return { amount: Math.min(...Object.values(f.prices)), covers: b === 'combo' ? '½ kg cake + 6 cupcakes' : 'box of 6' };
  }
  const row = priceChart[b];
  const amount = Math.min(...Object.values(row).map(lowest).filter((n): n is number => n != null));
  return { amount, covers: b };
}

// Hero slides: real cakes with no licensed characters. `field` is the stage colour, `disc` the halo behind the cake.
export const slides = [
  { slug: 'rose-two-tier', title: 'Fresh roses for the days that matter.', field: '#fbe4e9', disc: '#f2bfca' },
  { slug: 'sixty-gold', title: 'Milestone cakes, finished in gold.', field: '#f9e7e4', disc: '#ecd3a8' },
  { slug: 'saree-doll', title: 'Doll cakes, piped rose by rose.', field: '#fbe6e1', disc: '#f4d48a' },
  { slug: 'lavender-garden', title: 'A garden of buttercream flowers.', field: '#f1e6f6', disc: '#d8c6f1' },
  { slug: 'pastel-75', title: 'Two tiers for the big birthdays.', field: '#f6e6ee', disc: '#bfe0dc' },
];
