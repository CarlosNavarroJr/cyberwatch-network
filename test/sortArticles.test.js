import test from "node:test";
import assert from "node:assert/strict";

import { sortArticles } from "../src/utils/sortArticles.js";

const articles = [
  {
    id: "1",
    publishedAtISO: "2026-12-20T08:15:00Z",
  },
  {
    id: "2",
    publishedAtISO: "2026-12-20T15:45:00Z",
  },
  {
    id: "3",
    publishedAtISO: "2026-12-20T11:30:00Z",
  },
];

test("sort newest articles first by default", () => {
  const results = sortArticles(articles);

  assert.deepEqual(
    results.map((article) => article.id),
    ["2", "3", "1"],
  );
});

test("sorts oldest articles first", () => {
  const results = sortArticles(articles, "oldest");

  assert.deepEqual(
    results.map((article) => article.id),
    ["1", "3", "2"],
  );
});

test("does not modify the original article array", () => {
  const original = structuredClone(articles);

  sortArticles(articles, "oldest");

  assert.deepEqual(articles, original);
});

test("handles an empty article array", () => {
  assert.deepEqual(sortArticles([]), []);
});

test("supports legacy calendar dates", () => {
  const legacyArticles = [
    { id: "1", publishedAt: "2026-12-18" },
    { id: "2", publishedAt: "2026-12-20" },
  ];

  const results = sortArticles(legacyArticles);

  assert.equal(results[0].id, "2");
});

test("places invalid timestamps at the bottom", () => {
  const mixedArticles = [
    { id: "1", publishedAtISO: "invalid-date" },
    { id: "2", publishedAtISO: "2026-12-20T12:00:00Z" },
  ];

  const results = sortArticles(mixedArticles);

  assert.equal(results.at(-1).id, "1");
});

test("handles different time zones correctly", () => {
  const timeZoneArticles = [
    {
      id: "1",
      publishedAtISO: "2026-12-20T12:00:00Z",
    },
    {
      id: "2",
      publishedAtISO: "2026-12-20T08:30:00-05:00",
    },
  ];

  const results = sortArticles(timeZoneArticles);

  assert.equal(results[0].id, "2");
});

test("keeps missing dates last when sorting oldest first", () => {
  const mixedArticles = [
    { id: "1" },
    {
      id: "2",
      publishedAtISO: "2026-12-20T10:00:00Z",
    },
  ];

  const results = sortArticles(mixedArticles, "oldest");

  assert.equal(results.at(-1).id, "1");
});
