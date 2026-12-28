import test from "node:test";
import assert from "node:assert/strict";

import { getPublishers } from "../src/utils/getPublishers.js";

test("returns unique publisher names", () => {
  const articles = [
    { source: "SecurityWeek" },
    { source: "SecurityWeek" },
    { source: "BleepingComputer" },
  ];

  const publishers = getPublishers(articles);

  assert.equal(publishers.length, 2);
});

test("sorts publishers alphabetically", () => {
  const articles = [{ source: "SecurityWeek" }, { source: "BleepingComputer" }];

  assert.deepEqual(getPublishers(articles), [
    "BleepingComputer",
    "SecurityWeek",
  ]);
});

test("ignores missing and empty publisher names", () => {
  const articles = [
    { source: "SecurityWeek" },
    { source: "" },
    { source: null },
    { source: "   " },
    {},
  ];

  assert.deepEqual(getPublishers(articles), ["SecurityWeek"]);
});

test("returns an empty array when no articles exist", () => {
  assert.deepEqual(getPublishers([]), []);
});

test("removes unnecessary publisher whitespace", () => {
  const articles = [{ source: " SecurityWeek " }, { source: "SecurityWeek" }];

  assert.deepEqual(getPublishers(articles), ["SecurityWeek"]);
});
