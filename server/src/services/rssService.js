import Parser from "rss-parser";

const FEED_URL = "https://www.bleepingcomputer.com/feed/";

const parser = new Parser({
  timeout: 10000,
});

function normalizeArticle(item) {
  // ignore incomplete articles
  if (!item.title || !item.link || !item.pubDate) {
    return null;
  }

  // Only accept valid HTTP or HTTPS article links
  let articleUrl;

  try {
    articleUrl = new URL(item.link);

    if (articleUrl.protocol !== "https:" && articleUrl.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  // Convert RSS dates
  const publishedDate = new Date(item.pubDate);

  if (Number.isNaN(publishedDate.getTime())) {
    return null;
  }

  const description = (item.contentSnippet || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  return {
    id: item.guid || articleUrl.href,
    title: item.title.trim(),
    description,
    category: "Uncategorized",
    source: "BleepingComputer",
    publishedAt: publishedDate.toISOString().slice(0, 10),
    imageUrl: null,
    visual: "intelligence",
    url: articleUrl.href,
  };
}

export async function fetchRssArticles() {
  const feed = await parser.parseURL(FEED_URL);

  const articles = (feed.items || []).map(normalizeArticle).filter(Boolean);

  return articles;
}
