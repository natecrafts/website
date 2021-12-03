import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

type TestWindow = Window & { testCopy?: string };

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  // Serve the build in memory. No requests go to production or third parties.
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://natecrafts.com")
      return route.fulfill({ body: "", contentType: "text/css" });
    const file = "dist" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    const contentType = file.endsWith(".js")
      ? "text/javascript"
      : file.endsWith(".css")
        ? "text/css"
        : "text/html";
    try {
      const body = await readFile(file);
      return route.fulfill({ body, contentType });
    } catch {
      errors.push("Missing: " + file);
      return route.fulfill({ status: 404 });
    }
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          (window as TestWindow).testCopy = value;
        },
      },
    });
  });
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/", "/about/", "/tags/", "/tags/java/", "/posts/build-java-classpath/"]) {
      await page.goto("https://natecrafts.com" + path, {
        waitUntil: "networkidle",
      });
      assert.deepEqual(errors, []);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        width + " " + path,
      );
      console.log("OK", width, path);
    }
  }
  await page.click("#theme-toggle");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.getAttribute("html", "data-theme"), "dark");
  const buttons = page.locator(".copy-code-btn");
  await buttons.first().waitFor();
  assert.equal(await buttons.count(), await page.locator("pre.astro-code").count());
  await buttons.first().click();
  assert.equal(
    await page.evaluate(() => (window as TestWindow).testCopy),
    await page.locator("pre code").first().textContent(),
  );
  assert.equal(await page.locator(".copy-code-btn").first().textContent(), "Copied!");
  assert.deepEqual(errors, []);
  console.log("OK theme persistence and copy button");
} finally {
  await browser.close();
}
