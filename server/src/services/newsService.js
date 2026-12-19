import { sampleArticles } from "../data/sampleArticles.js";

export function getNewsArticles() {
  return sampleArticles.map((article) => ({
    ...article,
  }));
}
