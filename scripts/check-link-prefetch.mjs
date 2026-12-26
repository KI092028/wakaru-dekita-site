/**
 * 静的出力をローカル配信して実行する。
 * BASE=http://127.0.0.1:8797 node scripts/check-link-prefetch.mjs
 *
 * 高速移動で通信が取り消されるかはタイミングに左右されるため、
 * リンクを押す前に別ページのデータを要求した時点でも失敗にする。
 */
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";

const base = new URL(process.env.BASE ?? "http://127.0.0.1:8797");
assert(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname));

const paths = [
  "/contact", "/teachers/use", "/terms", "/about", "/teachers",
  "/teachers/rec", "/teachers/rec/count-to-31", "/learn/long-division-2",
  "/learn/manuscript", "/record", "/privacy", "/404.html", "/learn", "/",
];

async function check(browser) {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const errors = [];
  const unexpected = [];
  let destination = null;

  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) => {
    errors.push(`${request.url()} ${request.failure()?.errorText}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== base.origin) return route.abort();
    if (url.searchParams.has("_rsc") || request.headers().rsc === "1") {
      if (url.pathname !== destination || request.headers()["next-router-prefetch"] === "1") {
        unexpected.push(url.pathname);
      }
    }
    return route.continue();
  });

  // 画面内のリンクとスクロール後のフッターを表示し、通信完了を待たず次へ。
  for (const path of paths) {
    await page.goto(new URL(path, base).href, { waitUntil: "load" });
    await page.locator("main h1").waitFor();
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
  }

  // 実際に押した先だけは開けることも確かめる。
  await page.goto(new URL("/contact", base).href, { waitUntil: "networkidle" });
  destination = "/learn/manuscript.txt";
  await page.locator('main a[href="/learn/manuscript"]').tap();
  await page.waitForURL(new URL("/learn/manuscript", base).href);
  await page.locator("textarea").waitFor();
  await page.waitForLoadState("networkidle");

  console.log(browser.browserType().name(), paths.length, "画面", "先読み", unexpected.length, "エラー", errors.length);
  assert.deepEqual({ unexpected, errors }, { unexpected: [], errors: [] });
}

for (const engine of [webkit, chromium]) {
  const browser = await engine.launch(engine === chromium ? { channel: "chrome" } : {});
  try {
    await check(browser);
  } finally {
    await browser.close();
  }
}
