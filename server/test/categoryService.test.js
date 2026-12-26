import test from "node:test";
import assert from "node:assert/strict";

import { categorizeArticle } from "../src/services/categoryService.js";

test("categorizes ransomware articles", () => {
  const article = {
    title: "New Ransomware Attack Reported",
    description: "Businesses investigate the incident.",
  };

  assert.equal(categorizeArticle(article), "Ransomware");
});

test("categorizes vulnerabilities using CVE IDs", () => {
  const article = {
    title: "CVE-2026-12345 Under Investigation",
    description: "Security teams review affected systems.",
  };

  assert.equal(categorizeArticle(article), "Vulnerabilities");
});

test("uses the description when the title is unclear", () => {
  const article = {
    title: "Researchers Issue New Warning",
    description: "Cloud security teams identify new risks.",
  };

  assert.equal(categorizeArticle(article), "Cloud Security");
});

test("returns Uncategorized for unknown topics", () => {
  const article = {
    title: "Technology Industry Update",
    description: "An overview of recent developments.",
  };

  assert.equal(categorizeArticle(article), "Uncategorized");
});
