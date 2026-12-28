import { describe, expect, it } from 'vitest';
import { GAME_PRODUCTS, HEALTH_PRODUCTS, productUrl, productsFor, showsProductBadge } from '../src/data/affiliateProducts';

describe('affiliate product badge', () => {
  it.each(['/games.html', '/solitaire', '/enbrel-assistance-program.html', '/prescription-drug-assistance.html'])(
    'shows on %s', (p) => expect(showsProductBadge(p)).toBe(true));

  it.each(['/', '/index.html', '/es.html', '/medicare-quote-vernal.html', '/medicare-advantage-plans-vernal.html', '/part-d-plans-vernal.html', '/medigap.html', '/medicare-enrollment-vernal.html', '/medicare-roosevelt-utah.html', '/does-medicare-cover-ozempic-wegovy.html'])(
    'stays off %s', (p) => expect(showsProductBadge(p)).toBe(false));

  it('matches the items to the page', () => {
    expect(productsFor('/word-search.html')).toBe(GAME_PRODUCTS);
    expect(productsFor('/farxiga-assistance-program.html')).toBe(HEALTH_PRODUCTS);
  });

  it('builds a tagged Amazon link', () => {
    expect(productUrl(HEALTH_PRODUCTS[0], 'example-20')).toBe('https://www.amazon.com/s?k=weekly+pill+organizer+large&tag=example-20');
  });
});
