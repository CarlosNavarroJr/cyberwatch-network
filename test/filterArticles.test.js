import test from "node:test";
import assert from "node:assert/strict";

import { filterArticles } from "../src/utils/filterArticles.js";

const articles = [
  {
    id: "1",
    title: "Ransomware Attack Reported",
    description: "Organizations review their defenses.",
    category: "Ransomware",
    source: "BleepingComputer",
  },
  {
    id: "2",
    title: "New Cloud Security Update",
    description: "Microsoft releases security guidance.",
    category: "Cloud Security",
    source: "SecurityWeek",
  },
  {
    id: "3",
    title: "Researchers Investigate Suspicious Software",
    description: "A new malware campaign was identified.",
    category: "Malware",
    source: "SecurityWeek",
  },
];

test("returns all articles for an empty search", () => {
  const results = filterArticles(articles);

  assert.equal(results.length, 3);
});

test("searches headlines without case sensitivity", () => {
  const results = filterArticles(articles, "RANSOMWARE");

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "1");
});

test("searches article descriptions", () => {
  const results = filterArticles(articles, "Microsoft");

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "2");
});

test("searches publisher names", () => {
  const results = filterArticles(articles, "SecurityWeek");

  assert.equal(results.length, 2);
});

test("ignores surrounding whitespace", () => {
  const results = filterArticles(articles, " malware ");

  assert.equal(results.length, 1);
});

test("combines category and search filters", () => {
  const results = filterArticles(articles, "SecurityWeek", "Cloud Security");

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "2");
});

test("returns no results for conflicting filters", () => {
  const results = filterArticles(articles, "ransomware", "Malware");

  assert.equal(results.length, 0);
});

test("handles missing optional article fields", () => {
  const results = filterArticles([{ title: "Security Update" }], "unknown");

  assert.equal(results.length, 0);
});

test("does not modify the original article array", () => {
  const original = structuredClone(articles);

  filterArticles(articles, "malware");

  assert.deepEqual(articles, original);
});

test("filters articles by publisher", () => {
  const results = filterArticles(articles, "", "All News", "SecurityWeek");

  assert.equal(results.length, 2);

  assert.ok(results.every((article) => article.source === "SecurityWeek"));
});

test("returns all publishers when none is selected", () => {
  const results = filterArticles(articles, "", "All News", "");

  assert.equal(results.length, 3);
});

test("combines publisher, category, and search", () => {
  const results = filterArticles(
    articles,
    "Microsoft",
    "Cloud Security",
    "SecurityWeek",
  );

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "2");
});

test("returns no results for conflicting publishers", () => {
  const results = filterArticles(
    articles,
    "ransomware",
    "All News",
    "SecurityWeek",
  );

  assert.equal(results.length, 0);
});

test("requires an exact publisher match", () => {
  const results = filterArticles(articles, "", "All News", "Security");

  assert.equal(results.length, 0);
});
