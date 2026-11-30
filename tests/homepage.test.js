const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("all plans lead to the published WeChat contact", () => {
  assert.match(html, /id="wechat-id">1184712216</);
  for (const plan of ["Pro", "Max", "Ultra"]) {
    assert.ok(html.includes(`href="#contact" data-plan="Claude ${plan}"`));
  }
  assert.doesNotMatch(html, /stripe|paypal|checkout/i);
});

test("the plan catalog cites the official Claude pricing", () => {
  assert.match(html, /Claude 官方公开美元价格/);
  assert.match(html, /href="https:\/\/claude\.com\/pricing"/);
});
