import { rssSources } from "../config/rssSources.js";
import { fetchRssArticles } from "./rssService.js";
import { categorizeArticle } from "./categoryService.js";
import { getCachedNews } from "./newsCache.js";

function normalizeDuplicateKey(url) {
  const parsedUrl = new URL(url);

  parsedUrl.hash = "";

  const trackingKeys = ["fbclid", "gclid", "mc_cid", "mc_eid"];

  for (const key of [...parsedUrl.searchParams.keys()]) {
    if (key.startsWith("utm_") || trackingKeys.includes(key)) {
      parsedUrl.searchParams.delete(key);
    }
  }

  if (parsedUrl.pathname !== "/") {
    parsedUrl.pathname = parsedUrl.pathname.replace(/\/+$/, "") || "/";
  }

  return parsedUrl.href;
}

function removeDuplicates(articles) {
  const seen = new Set();

  return articles.filter((article) => {
    const key = normalizeDuplicateKey(article.url);

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

async function loadFreshNewsArticles() {
  const results = await Promise.allSettled(
    rssSources.map((source) => fetchRssArticles(source)),
  );

  const articles = [];
  const sources = [];

  results.forEach((result, index) => {
    const source = rssSources[index];

    if (result.status === "fulfilled") {
      articles.push(...result.value);

      sources.push({
        name: source.name,
        status: "ok",
        count: result.value.length,
      });
    } else {
      console.error(`RSS feed failed (${source.name}):`, result.reason);

      sources.push({
        name: source.name,
        status: "error",
        count: 0,
      });
    }
  });

  const uniqueArticles = removeDuplicates(articles);

  const categorizedArticles = uniqueArticles.map((article) => ({
    ...article,
    category: categorizeArticle(article),
  }));

  categorizedArticles.sort(
    (a, b) => Date.parse(b.publishedAtISO) - Date.parse(a.publishedAtISO),
  );

  return {
    articles: categorizedArticles,
    sources,
    allFailed:
      results.length === 0 ||
      results.every((result) => result.status === "rejected"),
  };
}

export async function getNewsArticles() {
  return getCachedNews(loadFreshNewsArticles);
}
