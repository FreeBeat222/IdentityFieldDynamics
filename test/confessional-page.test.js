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
  assert.match(page, /Discussion locked · read only/);
  assert.match(page, /const locked = data\.thread\.status === "locked"/);
  assert.match(page, /Speak freely\. Think openly\. Disagree vigorously\./);
});

test("Confessional page calls the public listing and in-place discussion APIs", () => {
  assert.match(page, /\/api\/confessional\/threads\?limit=/);
  assert.match(page, /\/api\/confessional\/threads\/"\+encodeURIComponent/);
  assert.match(page, /parent_reply_id/);
  assert.match(page, /escapeHtml/);
});

test("Confessional page exposes verified participation and contribution controls", () => {
  assert.match(page, /id="register-form"/);
  assert.match(page, /id="login-form"/);
  assert.match(page, /id="spark-form"/);
  assert.match(page, /data-reply-thread/);
  assert.match(page, /data-reply-to/);
  assert.match(page, /data-report-type/);
  assert.match(page, /resend-verification/);
  assert.match(page, /\/api\/confessional\/reports/);
  assert.match(page, /\/api\/confessional\/register/);
  assert.match(page, /\/api\/confessional\/verify/);
  assert.match(page, /\/api\/confessional\/threads/);
});

test("all Confessional browser scripts parse as JavaScript", () => {
  const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length >= 2, "feed and participant scripts must exist");
  for (const match of scripts) assert.doesNotThrow(() => new vm.Script(match[1]));
});

const server = fs.readFileSync("server.js", "utf8");

test("canonical /confessional route serves the participant interface", () => {
  assert.match(
    server,
    /app\.get\("\/confessional",\s*\(_req,\s*res\)\s*=>\s*res\.sendFile\(require\("path"\)\.join\(__dirname,\s*"public",\s*"confessional\.html"\)\)\)/
  );
});
