import assert from "node:assert/strict";
import { getCachedNews } from "./src/services/newsCache.js";

const successfulLoader = async () => ({
  articles: [{ id: "test-001", title: "Cached Article" }],
  sources: [{ name: "Test Source", status: "ok", count: 1 }],
  allFailed: false,
});

const failedLoader = async () => ({
  articles: [],
  sources: [{ name: "Test Source", status: "error", count: 0 }],
  allFailed: true,
});

const first = await getCachedNews(successfulLoader);
assert.equal(first.cache.status, "refreshed");

const second = await getCachedNews(failedLoader);
assert.equal(second.cache.status, "fresh");

// Allow the temporary five-second TTL to expire.
await new Promise((resolve) => setTimeout(resolve, 5200));

const third = await getCachedNews(failedLoader);
assert.equal(third.cache.status, "stale");
assert.equal(third.articles[0].title, "Cached Article");

console.log("Cache refresh, reuse, and stale fallback passed.");
