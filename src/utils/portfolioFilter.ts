import type { PortfolioCategory, PortfolioItem } from '../data/portfolio';

export function filterPortfolioItems(
  items: readonly PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'Semua') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function getPortfolioCategoryCounts(
  items: readonly PortfolioItem[],
  categories: readonly PortfolioCategory[]
): Record<PortfolioCategory, number> {
  const counts = {} as Record<PortfolioCategory, number>;
  for (const cat of categories) {
    counts[cat] = cat === 'Semua' ? items.length : items.filter((i) => i.category === cat).length;
  }
  return counts;
}
