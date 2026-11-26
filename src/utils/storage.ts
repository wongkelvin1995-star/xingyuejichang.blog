export interface HistoryItem {
  type: 'brand' | 'article';
  slug: string;
  title: string;
  url: string;
  visitedAt: string;
}

const KEYS = {
  favBrands: 'starmoon_fav_brands',
  favArticles: 'starmoon_fav_articles',
  compareSlugs: 'starmoon_compare_slugs',
  history: 'starmoon_history',
  searchHistory: 'starmoon_search_history',
  readingMode: 'starmoon_reading_mode',
} as const;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function getFavBrands(): string[] {
  return readJson<string[]>(KEYS.favBrands, []);
}

export function toggleFavBrand(slug: string): string[] {
  const current = getFavBrands();
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  writeJson(KEYS.favBrands, next);
  return next;
}

export function getFavArticles(): string[] {
  return readJson<string[]>(KEYS.favArticles, []);
}

export function toggleFavArticle(slug: string): string[] {
  const current = getFavArticles();
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  writeJson(KEYS.favArticles, next);
  return next;
}

export function getCompareSlugs(): string[] {
  return readJson<string[]>(KEYS.compareSlugs, ['lingdongyun', 'muguang']);
}

export function setCompareSlugs(slugs: string[]): void {
  writeJson(KEYS.compareSlugs, slugs.slice(0, 4));
}

export function getVisitHistory(): HistoryItem[] {
  return readJson<HistoryItem[]>(KEYS.history, []);
}

export function recordVisit(item: Omit<HistoryItem, 'visitedAt'>): void {
  const list = getVisitHistory().filter((h) => !(h.type === item.type && h.slug === item.slug));
  list.unshift({ ...item, visitedAt: new Date().toISOString().slice(0, 10) });
  writeJson(KEYS.history, list.slice(0, 20));
}

export function getSearchHistory(): string[] {
  return readJson<string[]>(KEYS.searchHistory, []);
}

export function addSearchHistory(q: string): string[] {
  const clean = q.trim();
  if (!clean) return getSearchHistory();
  const list = [clean, ...getSearchHistory().filter((i) => i !== clean)].slice(0, 8);
  writeJson(KEYS.searchHistory, list);
  return list;
}

export function clearSearchHistory(): void {
  writeJson(KEYS.searchHistory, []);
}

export function clearAllLocalData(): void {
  if (typeof window === 'undefined') return;
  try {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    document.documentElement.setAttribute('data-reading-mode', 'false');
  } catch {}
}
