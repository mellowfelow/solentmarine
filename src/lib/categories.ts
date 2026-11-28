import { Product } from '../types';

/**
 * Membership test for /shop/[category]/ pages. "new" is derived from product condition
 * (anything not marked used, parts excluded); other categories use the product's own list.
 */
export function inCategory(p: Product, slug: string): boolean {
  if (slug === 'new') return p.condition !== 'used' && !p.category.includes('parts');
  return (p.category as string[]).includes(slug);
}
