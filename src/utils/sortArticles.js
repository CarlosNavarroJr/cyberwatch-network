export function sortArticles(articles, order = "newest") {
  const direction = order === "oldest" ? 1 : -1;

  return [...articles].sort((a, b) => {
    const left = Date.parse(a.publishedAtISO ?? a.publishedAt);

    const right = Date.parse(b.publishedAtISO ?? b.publishedAt);

    if (Number.isNaN(left)) {
      return Number.isNaN(right) ? 0 : 1;
    }

    if (Number.isNaN(right)) {
      return -1;
    }

    return direction * (left - right);
  });
}
