import test from "node:test";
import assert from "node:assert/strict";

import {
  ARTICLES_PER_PAGE,
  paginateArticles,
} from "../src/utils/paginateArticles.js";

const articles = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  title: `Article ${index + 1}`,
}));

test("displays six articles by default", () => {
  const result = paginateArticles(articles);

  assert.equal(result.visibleArticles.length, ARTICLES_PER_PAGE);

  assert.equal(result.remainingCount, 8);
  assert.equal(result.hasMore, true);
});

test("displays twelve articles after loading more", () => {
  const result = paginateArticles(articles, 12);

  assert.equal(result.visibleArticles.length, 12);
  assert.equal(result.remainingCount, 2);
});

test("handles the final partial batch", () => {
  const result = paginateArticles(articles, 12);

  assert.equal(result.nextBatchSize, 2);
  assert.equal(result.hasMore, true);
});

test("hides Load More when all articles are visible", () => {
  const result = paginateArticles(articles, 18);

  assert.equal(result.visibleArticles.length, 14);
  assert.equal(result.remainingCount, 0);
  assert.equal(result.hasMore, false);
  assert.equal(result.nextBatchSize, 0);
});

test("handles fewer than six articles", () => {
  const smallCollection = articles.slice(0, 3);

  const result = paginateArticles(smallCollection);

  assert.equal(result.visibleArticles.length, 3);
  assert.equal(result.hasMore, false);
});

test("handles exactly six articles", () => {
  const sixArticles = articles.slice(0, 6);

  const result = paginateArticles(sixArticles);

  assert.equal(result.visibleArticles.length, 6);
  assert.equal(result.hasMore, false);
});

test("handles an empty array", () => {
  const result = paginateArticles([]);

  assert.deepEqual(result.visibleArticles, []);
  assert.equal(result.hasMore, false);
  assert.equal(result.remainingCount, 0);
});

test("preserves the original article order", () => {
  const result = paginateArticles(articles);

  assert.deepEqual(
    result.visibleArticles.map((article) => article.id),
    [1, 2, 3, 4, 5, 6],
  );
});

test("does not modify the original array", () => {
  const original = structuredClone(articles);

  paginateArticles(articles, 12);

  assert.deepEqual(articles, original);
});
