import assert from "node:assert/strict";
import { test } from "node:test";
import { won } from "./money.ts";

test("won follows each language's habit", () => {
  assert.equal(won(489000, "ko"), "489,000원");
  assert.equal(won(489000, "en"), "₩489,000");
});
