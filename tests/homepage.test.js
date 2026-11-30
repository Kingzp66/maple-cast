const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("the membership page presents the new brand and both catalogs", () => {
  assert.match(html, /<title>枫叶代充｜ChatGPT 与 Claude 会员代充<\/title>/);
  assert.match(html, /id="chatgpt-title">ChatGPT 会员/);
  assert.match(html, /id="claude-title">Claude 会员/);
  assert.doesNotMatch(html, /Maple Cast/);
});

test("monthly reference prices match their plan cards", () => {
  const planPrices = new Map([
    ["ChatGPT Go", "¥99"],
    ["ChatGPT Plus", "¥165"],
    ["ChatGPT Pro", "¥850"],
    ["Claude Pro", "¥299"],
    ["Claude Max", "¥999"],
    ["Claude Ultra", "¥1,699"]
  ]);
  for (const [plan, price] of planPrices) {
    const card = html.match(new RegExp(`<h4>${plan}</h4>[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card?.includes(`<strong>${price}</strong>`), plan);
  }
  assert.match(html, /人民币月付参考价/);
  assert.match(html, /¥1,299 起/);
  assert.match(html, /¥3,299 起/);
});

test("the plans and services lead to WeChat and the flow keeps login with the account owner", () => {
  assert.match(html, /id="wechat-id">1184712216</);
  const topics = [
    "ChatGPT Go 套餐", "ChatGPT Plus 套餐",
    "ChatGPT Pro 标准用量", "ChatGPT Pro 高用量", "ChatGPT Pro 最高用量",
    "Claude Pro 套餐", "Claude Max 套餐", "Claude Ultra 套餐",
    "本人账号代充", "Claude 成品号", "纯净使用环境教程"
  ];
  for (const topic of topics) {
    assert.ok(html.includes(`href="#contact" data-topic="${topic}"`), topic);
  }
  assert.match(html, /账号登录与验证由本人操作/);
  assert.doesNotMatch(html, /<form\b|stripe|paypal|checkout/i);
});
