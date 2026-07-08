const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const terms = fs.readFileSync(path.join(__dirname, "..", "terms.html"), "utf8");
const privacy = fs.readFileSync(path.join(__dirname, "..", "privacy.html"), "utf8");

test("terms page is available at the clean terms URL", () => {
  assert.match(terms, /<title>Terms of Service \| Maple Cast<\/title>/);
  assert.match(terms, /https:\/\/www\.maplecastshop\.com\/terms/);
  assert.match(terms, /Products ship from Toronto, Canada/);
  assert.match(terms, /maplecastshop@gmail\.com/);
});

test("privacy page is available at the clean privacy URL", () => {
  assert.match(privacy, /<title>Privacy Policy \| Maple Cast<\/title>/);
  assert.match(privacy, /https:\/\/www\.maplecastshop\.com\/privacy/);
  assert.match(privacy, /Maple Cast does not store full card numbers/);
  assert.match(privacy, /maplecastshop@gmail\.com/);
});
