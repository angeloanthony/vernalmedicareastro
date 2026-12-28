// src/data/affiliateProducts.ts — the floating rotating product badge.
//
// DRAFT until AMAZON_TAG is set: with no tag the badge renders only in `astro dev`
// and never in a production build. Before setting it: Amazon Associates account
// approved, agency/carrier OK received, privacy + terms pages updated, and the
// "As an Amazon Associate I earn from qualifying purchases." statement added.
//
// Everyday health and home items only — no insurance, no Medicare plan offers,
// no prices or Amazon photos (both must come from Amazon's own tools).
export const AMAZON_TAG: string | null = null;

export interface AffiliateProduct {
  icon: string;
  name: string;
  /** Amazon search phrase the link opens. */
  search: string;
}

// Items match the page they sit on: health and home-safety items beside
// medication content, puzzles and cards beside the games.
export const HEALTH_PRODUCTS: AffiliateProduct[] = [
  { icon: '💊', name: 'Weekly pill organizers', search: 'weekly pill organizer large' },
  { icon: '🩺', name: 'Blood pressure monitors', search: 'upper arm blood pressure monitor' },
  { icon: '⏰', name: 'Medication reminders', search: 'medication reminder alarm clock' },
  { icon: '✂️', name: 'Pill cutters', search: 'pill cutter' },
  { icon: '🔍', name: 'Lighted magnifiers', search: 'lighted magnifying glass for reading' },
  { icon: '🚿', name: 'Shower chairs', search: 'shower chair for seniors' },
  { icon: '🛁', name: 'Bathroom grab bars', search: 'bathroom grab bars' },
  { icon: '☎️', name: 'Large-button phones', search: 'large button phone for seniors' },
];

export const GAME_PRODUCTS: AffiliateProduct[] = [
  { icon: '🃏', name: 'Large-print playing cards', search: 'large print playing cards' },
  { icon: '🧩', name: 'Large-piece puzzles', search: 'large piece jigsaw puzzles for seniors' },
  { icon: '🔤', name: 'Large-print word search books', search: 'large print word search books' },
  { icon: '✏️', name: 'Large-print crossword books', search: 'large print crossword puzzle books' },
  { icon: '🀄', name: 'Mahjong sets', search: 'mahjong set' },
  { icon: '🖐️', name: 'Playing card holders', search: 'playing card holder hands free' },
  { icon: '🖼️', name: 'Puzzle boards', search: 'jigsaw puzzle board with drawers' },
  { icon: '💡', name: 'Reading lights', search: 'rechargeable book light' },
];

export function productUrl(product: AffiliateProduct, tag: string): string {
  return `https://www.amazon.com/s?${new URLSearchParams({ k: product.search, tag })}`;
}

// Allowlist, not a blocklist: a new page never gets the badge by accident. Keep
// it off the homepage and every plan, quote, enrollment and town page.
const GAME_PAGES = new Set(['games', 'solitaire', 'mahjong-solitaire', 'word-search', 'memory-match']);

/** The items for a page, or null where the badge must not appear. */
export function productsFor(pathname: string): AffiliateProduct[] | null {
  const page = pathname.replace(/^\//, '').replace(/\/$/, '').replace(/\.html$/, '');
  if (GAME_PAGES.has(page)) return GAME_PRODUCTS;
  if (page === 'prescription-drug-assistance' || /^[a-z0-9-]+-assistance-program$/.test(page)) return HEALTH_PRODUCTS;
  return null;
}

export function showsProductBadge(pathname: string): boolean {
  return productsFor(pathname) !== null;
}
