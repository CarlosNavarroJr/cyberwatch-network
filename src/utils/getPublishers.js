export function getPublishers(articles) {
  const publisherNames = articles
    .map((article) => article.source?.trim())
    .filter(Boolean);

  const uniquePublishers = [...new Set(publisherNames)];

  return uniquePublishers.sort((a, b) => a.localeCompare(b));
}
