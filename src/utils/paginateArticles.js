export const ARTICLES_PER_PAGE = 6;

export function paginateArticles(articles, visibleCount = ARTICLES_PER_PAGE) {
  const visibleArticles = articles.slice(0, visibleCount);

  const remainingCount = articles.length - visibleArticles.length;

  const hasMore = remainingCount > 0;

  const nextBatchSize = Math.min(ARTICLES_PER_PAGE, remainingCount);

  return {
    visibleArticles,
    remainingCount,
    hasMore,
    nextBatchSize,
  };
}
