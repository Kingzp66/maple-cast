const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("membership plans and services use the published WeChat contact", () => {
  assert.match(html, /id="wechat-id">1184712216</);
  const topics = [
    "Claude Pro 套餐",
    "Claude Max 套餐",
    "Claude Ultra 套餐",
    "Claude 代充",
    "Claude 成品号",
    "纯净使用环境教程"
  ];
  for (const topic of topics) {
    assert.ok(html.includes(`href="#contact" data-topic="${topic}"`), topic);
  }
  assert.doesNotMatch(html, /<form\b|stripe|paypal|checkout/i);
});

test("the plan catalog distinguishes official pricing from a service quote", () => {
  assert.match(html, /Claude 官方公开美元价格/);
  assert.match(html, /代充与成品号的报价请微信确认/);
  assert.match(html, /href="https:\/\/claude\.com\/pricing"/);
});
