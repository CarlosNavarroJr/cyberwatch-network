import { fetchRssArticles } from "./rssService.js";

export async function getNewsArticles() {
  const articles = await fetchRssArticles();

  return articles;
}
