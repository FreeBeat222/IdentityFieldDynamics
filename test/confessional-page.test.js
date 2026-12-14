const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const page = fs.readFileSync("public/confessional.html", "utf8");

test("Confessional page is a single continuous discussion feed", () => {
  assert.match(page, /<title>THE CONFESSIONAL/);
  assert.match(page, /id="feed"/);
  assert.match(page, /Load more history/);
  assert.match(page, /Most discussed first/);
  assert.match(page, /Speak freely\. Think openly\. Disagree vigorously\./);
});

test("Confessional page calls the public listing and in-place discussion APIs", () => {
  assert.match(page, /\/api\/confessional\/threads\?limit=/);
  assert.match(page, /\/api\/confessional\/threads\/"\+encodeURIComponent/);
  assert.match(page, /parent_reply_id/);
  assert.match(page, /escapeHtml/);
});

test("Confessional browser script parses as JavaScript", () => {
  const match = page.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, "inline application script must exist");
  assert.doesNotThrow(() => new vm.Script(match[1]));
});
