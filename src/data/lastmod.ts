/**
 * Honest per-page <lastmod> dates for sitemap.xml. Bump a page's date ONLY when its content
 * actually changes — identical dates across the whole sitemap tell crawlers nothing.
 */
export const LASTMOD_DEFAULT = '2026-11-17';

export const LASTMOD_STATIC: Record<string, string> = {
  '/privacy/': '2026-10-16',
  '/terms/': '2026-10-16',
  // v4 keyword map applied 19 Nov 2026 — only the pages whose on-page copy changed
  '/shop/parts/': '2026-11-19',
  '/shop/epropulsion/': '2026-11-19',
  // Used outboards category added 21 Nov 2026
  '/shop/used/': '2026-11-21',
  // New and used sections, home copy and new product photos 28 Nov 2026
  '/': '2026-11-28',
  '/shop/': '2026-11-28',
  '/shop/new/': '2026-11-28',
  '/shop/mid-range/': '2026-11-28',
  '/shop/mercury/': '2026-11-28',
  '/shop/honda/': '2026-11-28',
  '/shop/yamaha/': '2026-11-28',
  '/shop/suzuki/': '2026-11-28',
  '/shop/tohatsu/': '2026-11-28',
  '/brands/': '2026-11-28',
  '/about/': '2026-11-28',
  '/product/mercury-8hp-fourstroke/': '2026-11-28',
  '/product/used-yamaha-f5amhs/': '2026-11-28',
  '/product/used-yamaha-f9-9jmhs/': '2026-11-28',
  '/product/used-suzuki-df20as/': '2026-11-28',
  '/product/used-mercury-25hp-efi/': '2026-11-28',
  '/product/used-tohatsu-mfs3-5c/': '2026-11-28',
  '/product/used-honda-bf5ak3/': '2026-11-28',
  '/product/used-suzuki-df6a/': '2026-11-28',
  '/product/used-honda-bf10-shu/': '2026-11-28',
  '/product/used-tohatsu-mfs9-9e/': '2026-11-28',
  '/product/used-tohatsu-mfs30c/': '2026-11-28',
  '/product/used-mercury-40hp-fourstroke/': '2026-11-28',
};

export function lastmodFor(path: string): string {
  return LASTMOD_STATIC[path] ?? LASTMOD_DEFAULT;
}
