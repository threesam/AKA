import assert from "node:assert/strict";
import { test } from "node:test";
import { movedTo, oldSlug } from "../src/lib/utils/moved.js";

test("finds the post an old address belongs to", () => {
  assert.equal(oldSlug("the-day-after-tuesday"), "the-day-after-tuesday");
  assert.equal(oldSlug("art/d12-morning/some-photo"), "d12-morning");
});

test("sends old pages to what replaced them", () => {
  const cases = {
    "pancakes-not-pipelines/lady-liberty-and-tree-copy-small":
      "/art/protest-photography",
    "author/eleanor/page/4": "/about",
    "product/paradigm-lost": "/art/paradigm-lost-digital-pdf",
    "yom-kippur-יום-כפור": "/art/yom-kippur",
  };
  for (const [path, destination] of Object.entries(cases))
    assert.equal(movedTo(path), destination);
});

test("leaves unknown addresses alone", () => {
  for (const path of ["checkout", "wp-login.php", "product/other", ""])
    assert.equal(movedTo(path), undefined);
});
