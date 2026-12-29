import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPhone, isMobile } from "./phone.ts";

test("digits group themselves as 010-0000-0000", () => {
  assert.equal(formatPhone("0", ""), "0");
  assert.equal(formatPhone("0101", "010"), "010-1");
  assert.equal(formatPhone("01012345", "010-1234"), "010-1234-5");
  assert.equal(formatPhone("01012345678", ""), "010-1234-5678");
});

test("only 11 digits starting 010 get in", () => {
  assert.equal(formatPhone("1", ""), "", "must start with 0");
  assert.equal(formatPhone("011", "01"), "01", "must start with 010");
  assert.equal(formatPhone("010123456789999", ""), "010-1234-5678", "cut at 11 digits");
  assert.equal(formatPhone("010-12ab34", ""), "010-1234", "letters and symbols are dropped");
});

test("a number is valid only when complete", () => {
  assert.equal(isMobile("010-1234-5678"), true);
  assert.equal(isMobile("010-123-4567"), false);
  assert.equal(isMobile("010-1234-567"), false);
  assert.equal(isMobile("011-1234-5678"), false);
});
