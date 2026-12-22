import Parser from "rss-parser";

const FEED_URL = "https://www.bleepingcomputer.com/feed/";

const FEED_TIMEOUT_MS = 10_000;
const MAX_FEED_BYTES = 2 * 1024 * 1024;

const parser = new Parser();

const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedArticles = null;
let cacheExpiresAt = 0;
let refreshPromise = null;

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

async function downloadFeedXml() {
  const response = await fetch(FEED_URL, {
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });

  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`RSS feed returned HTTP ${response.status}`);
  }

  if (response.body === null) {
    throw new Error("RSS feed returned no response body");
  }

  const decoder = new TextDecoder();
  let totalBytes = 0;
  let xml = "";

  for await (const chunk of response.body) {
    totalBytes += chunk.byteLength;

    if (totalBytes > MAX_FEED_BYTES) {
      throw new Error(`RSS feed exceeded the ${MAX_FEED_BYTES}-byte limit`);
    }

    xml += decoder.decode(chunk, { stream: true });
  }

  return xml + decoder.decode();
}

async function refreshRssArticles() {
  const xml = await downloadFeedXml();
  const feed = await parser.parseString(xml);
  const articles = (feed.items || []).map(normalizeArticle).filter(Boolean);

  cachedArticles = articles;
  cacheExpiresAt = Date.now() + CACHE_TTL_MS;

  return articles;
}

export async function fetchRssArticles() {
  if (cachedArticles !== null && Date.now() < cacheExpiresAt) {
    return cachedArticles;
  }

  if (refreshPromise === null) {
    refreshPromise = refreshRssArticles().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
