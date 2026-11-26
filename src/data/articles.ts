import { ARTICLES_PART_1, type ArticleItem } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export type { ArticleItem };

export const ARTICLES: ArticleItem[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2].sort(
  (a, b) => a.order - b.order
);

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
