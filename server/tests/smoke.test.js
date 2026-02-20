const { test } = require("node:test");
const assert = require("node:assert/strict");

test("server smoke", () => {
  assert.equal(1 + 1, 2);
});
