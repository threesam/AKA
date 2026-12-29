import assert from "node:assert/strict";
import { test } from "node:test";
import { cardDate } from "../src/lib/utils/card-date.js";

test("card dates retain the reader's local month, day and year", () => {
  const original = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  for (let month = 0; month < 12; month++) {
    const stamp = new Date(Date.UTC(2024, month, 1, 0, 30));
    assert.equal(cardDate(stamp.toISOString()), original.format(stamp));
  }
  assert.equal(cardDate(""), "");
  assert.equal(cardDate(null), "");
  assert.equal(cardDate("unknown"), "Invalid Date");
});
