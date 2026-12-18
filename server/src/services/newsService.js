import { sampleArticles } from "../data/sampleArticles";

export function getNewsArticles() {
  return sampleArticles.map((article) => ({
    ...article,
  }));
}
