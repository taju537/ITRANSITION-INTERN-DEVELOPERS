const test = require("node:test");
const assert = require("node:assert/strict");
const lowestCommonMultiple = require("./lcm");

test("returns the lowest common multiple", () => {
  assert.equal(lowestCommonMultiple("12", "18"), "36");
  assert.equal(lowestCommonMultiple("21", "6"), "42");
  assert.equal(lowestCommonMultiple("7", "7"), "7");
});

test("supports large natural numbers", () => {
  assert.equal(
    lowestCommonMultiple("100000000000000000000", "300000000000000000000"),
    "300000000000000000000"
  );
});

test("rejects invalid natural numbers", () => {
  assert.equal(lowestCommonMultiple("12", "-18"), "NaN");
  assert.equal(lowestCommonMultiple("12.5", "18"), "NaN");
  assert.equal(lowestCommonMultiple("12", "0"), "NaN");
  assert.equal(lowestCommonMultiple(null, "18"), "NaN");
  assert.equal(lowestCommonMultiple("12", "18abc"), "NaN");
});
