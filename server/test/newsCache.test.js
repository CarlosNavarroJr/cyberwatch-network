import test from "node:test";
import assert from "node:assert/strict";

import { getCachedNews } from "../src/services/newsCache.js";

test("reuses cached news without fetching again", async () => {
  let fetchCount = 0;

  async function loadNews() {
    fetchCount += 1;

    return {
      articles: [
        {
          id: "test-001",
          title: "Example Security Article",
        },
      ],
      sources: [
        {
          name: "Test Publisher",
          status: "ok",
          count: 1,
        },
      ],
      allFailed: false,
    };
  }

  const first = await getCachedNews(loadNews);
  const second = await getCachedNews(loadNews);

  assert.equal(first.cache.status, "refreshed");
  assert.equal(second.cache.status, "fresh");
  assert.equal(fetchCount, 1);
  assert.equal(second.articles.length, 1);
});
