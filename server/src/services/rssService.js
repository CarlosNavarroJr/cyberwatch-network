import Parser from "rss-parser";

const parser = new Parser({
  timeout: 10000,
});

function normalizeArticle(item, source) {
  // Skip incomplete RSS entries.
  if (!item.title || !item.link) {
    return null;
  }

  let articleUrl;

  try {
    articleUrl = new URL(item.link);

    const feedUrl = new URL(source.url);
    const publisherHost = feedUrl.hostname.toLowerCase();
    const articleHost = articleUrl.hostname.toLowerCase();

    const baseDomain = publisherHost.replace(/^www\./, "");

    const isPublisherDomain =
      articleHost === baseDomain || articleHost === `www.${baseDomain}`;

    if (
      articleUrl.protocol !== "https:" ||
      !isPublisherDomain ||
      articleUrl.username ||
      articleUrl.password
    ) {
      return null;
    }
  } catch {
    return null;
  }

  const rawDate = item.isoDate || item.pubDate;

  if (!rawDate) {
    return null;
  }

  const publishedDate = new Date(rawDate);

  if (Number.isNaN(publishedDate.getTime())) {
    return null;
  }

  const description = (item.contentSnippet || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const publishedAtISO = publishedDate.toISOString();

  return {
    id: `${source.id}:${articleUrl.href}`,
    title: item.title.trim(),
    description,
    category: "Uncategorized",
    source: source.name,
    publishedAt: publishedDate.toISOString().slice(0, 10),
    publishedAtISO,
    imageUrl: null,
    visual: "intelligence",
    url: articleUrl.href,
  };
}

export async function fetchRssArticles(source) {
  const feed = await parser.parseURL(source.url);

  return (feed.items || [])
    .map((item) => normalizeArticle(item, source))
    .filter(Boolean);
}
