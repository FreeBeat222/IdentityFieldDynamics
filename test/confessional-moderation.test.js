const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const page = fs.readFileSync("public/confessional-moderation.html", "utf8");

test("moderation interface is private from search indexing and explains review principles", () => {
  assert.match(page, /name="robots" content="noindex,nofollow"/);
  assert.match(page, /A report is an allegation for review—not a verdict/);
  assert.match(page, /disagreement and unpopular ideas are not/i);
  assert.match(page, /id="reports"/);
  assert.match(page, /id="filter"/);
});

test("moderation interface calls authenticated queue and decision endpoints", () => {
  assert.match(page, /\/api\/confessional\/me/);
  assert.match(page, /\/api\/confessional\/moderation\/reports/);
  assert.match(page, /data-decision/);
  assert.match(page, /window\.confirm/);
});

test("moderation browser script parses", () => {
  const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new vm.Script(scripts[0][1]));
});
