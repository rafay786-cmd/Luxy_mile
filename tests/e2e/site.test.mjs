import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3100";
const screenshots = process.env.TEST_SCREENSHOTS_DIR;
let browser;

before(async () => {
  browser = await chromium.launch({
    executablePath: process.env.CHROME_EXECUTABLE,
    args: ["--no-sandbox"],
  });
  if (screenshots) await mkdir(screenshots, { recursive: true });
});

after(async () => { await browser?.close(); });

test("desktop homepage, navigation, public pages, and missing routes", { timeout: 120_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  try {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: "networkidle" });
    assert.match(await page.locator("h1").innerText(), /Win more direct bookings/);
    await page.locator(".home-hero-photo img").evaluate((image) => image.decode());
    if (screenshots) await page.screenshot({ path: `${screenshots}/desktop.png`, fullPage: true, timeout: 30_000 });
    await page.locator(".desktop-nav summary").click();
    await page.getByRole("link", { name: "Google Ads & PPC", exact: true }).first().click();
    await page.waitForURL("**/services/google-ads");
    await page.getByRole("heading", { name: /right trips/ }).waitFor();
    const routes = [
      "/services", "/services/limo-seo", "/services/website-design", "/services/local-seo",
      "/services/lead-automation", "/services/reputation", "/case-studies", "/about",
      "/insights", "/insights/measure-qualified-limo-leads", "/insights/structure-airport-transfer-campaigns",
      "/insights/mobile-quote-form-for-transportation", "/contact", "/privacy", "/terms", "/thank-you", "/robots.txt", "/sitemap.xml",
    ];
    for (let index = 0; index < routes.length; index += 4) {
      await Promise.all(routes.slice(index, index + 4).map(async (route) => {
        const response = await page.request.get(base + route);
        assert.equal(response.status(), 200, route);
      }));
    }
    await page.goto(base + "/insights/measure-qualified-limo-leads");
    await page.getByRole("heading", { name: "Give every enquiry a clear status" }).waitFor();
    await page.goto(base + "/unknown");
    assert.match(await page.locator("h1").innerText(), /couldn’t find/);
    await page.goto(base + "/case-studies/unapproved");
    assert.match(await page.locator("h1").innerText(), /couldn’t find/);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test("mobile navigation, page width, and article search", { timeout: 45_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, hasTouch: true });
  try {
    await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    if (screenshots) await page.screenshot({ path: `${screenshots}/mobile.png`, fullPage: true, timeout: 20_000 });
    const open = page.getByRole("button", { name: "Open navigation" });
    await open.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    assert.equal(await open.evaluate((button) => button === document.activeElement), true);
    await open.click();
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Insights" }).click();
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    await page.getByLabel("Search articles").fill("airport");
    assert.equal(await page.locator(".article-card").count(), 1);
    await page.getByLabel("Category").selectOption("Website Conversion");
    await page.getByText("No articles match your search.").waitFor();
  } finally { await page.close(); }
});

test("scroll and hover motion respect reduced-motion preferences", { timeout: 30_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 850 }, reducedMotion: "no-preference" });
  try {
    await page.goto(base, { waitUntil: "networkidle" });
    const card = page.locator(".service-card").first();
    const revealed = await card.evaluate((element) => new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (!element.style.transform) return;
        observer.disconnect();
        clearTimeout(timeout);
        resolve(true);
      });
      const timeout = setTimeout(() => {
        observer.disconnect();
        resolve(false);
      }, 3000);
      observer.observe(element, { attributes: true, attributeFilter: ["style"] });
      element.scrollIntoView({ block: "center" });
    }));
    assert.equal(revealed, true);

    await card.hover();
    const imageSelector = ".service-card:first-child img";
    await page.waitForFunction((selector) => Boolean(document.querySelector(selector)?.style.transform), imageSelector);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction((selector) => !document.querySelector(selector)?.style.transform, imageSelector);

    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".service-card").first().hover();
    assert.equal(await page.locator(imageSelector).first().evaluate((image) => getComputedStyle(image).transform), "none");
    assert.equal(await page.locator("h1").evaluate((heading) => getComputedStyle(heading).opacity), "1");
  } finally { await page.close(); }
});

test("FAQ answers animate both ways and support keyboard and reduced motion", { timeout: 45_000 }, async () => {
  const page = await browser.newPage({ reducedMotion: "no-preference" });
  try {
    await page.goto(base + "/services", { waitUntil: "networkidle" });
    const item = page.locator("[data-faq-item]").first();
    const summary = item.locator("summary");
    const answer = item.locator(".faq-answer");
    await summary.scrollIntoViewIfNeeded();

    const animate = (clicks = 1) => answer.evaluate((panel, count) => {
      const button = panel.parentElement.querySelector("summary");
      for (let index = 0; index < count; index += 1) button.click();
      return Boolean(panel.style.height);
    }, clicks);

    assert.equal(await animate(), true);
    await page.waitForFunction(() => {
      const item = document.querySelector("[data-faq-item]");
      return item.open && !item.querySelector(".faq-answer").style.height;
    });
    assert.ok((await answer.boundingBox()).height > 0);
    assert.equal(await animate(), true);
    await item.locator("p").waitFor({ state: "hidden" });

    assert.equal(await animate(3), true);
    await page.waitForFunction(() => {
      const item = document.querySelector("[data-faq-item]");
      return item.open && !item.querySelector(".faq-answer").style.height;
    });
    await summary.press("Enter");
    await item.locator("p").waitFor({ state: "hidden" });
    assert.equal(await summary.evaluate((element) => element === document.activeElement), true);

    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await animate(), false);
    assert.equal(await item.evaluate((element) => element.open), true);
  } finally { await page.close(); }
});

test("contact validation, retry, and confirmation with simulated delivery", { timeout: 45_000 }, async (t) => {
  const page = await browser.newPage();
  try {
    await page.goto(base + "/contact");
    const send = page.getByRole("button", { name: "Send My Enquiry" });
    if (await send.isDisabled()) {
      await page.getByText("Online enquiries are currently unavailable.").waitFor();
      t.skip("Start the test server with test-only mail settings to exercise configured form behavior.");
      return;
    }
    await send.click();
    await page.getByText("Enter your full name.").waitFor();
    await page.getByText("Confirm that we can contact you about your enquiry.").waitFor();
    await page.getByLabel("Full name").fill("Test Operator");
    await page.getByLabel("Business name").fill("Test Transportation");
    await page.getByLabel("Work email").fill("operator@example.com");
    await page.getByLabel("Business website").fill("example.com");
    await page.getByLabel("Business type").selectOption("black-car");
    await page.getByLabel("Primary service area").fill("Test Market");
    await page.getByLabel("Main growth challenge").fill("We want to verify the enquiry workflow.");
    await page.getByText("Add more business details (optional)").click();
    await page.getByLabel("Fleet size").fill("4");
    await page.getByLabel("Monthly ad spend").selectOption("Under $2,500");
    await page.getByLabel("Additional context").fill("We mainly serve airport transfers.");
    await page.getByText("Add more business details (optional)").click();
    await page.getByRole("checkbox").check();
    let requests = 0;
    await page.route("**/api/contact", async (route) => {
      requests += 1;
      if (requests === 1) {
        await route.fulfill({
          status: 422,
          json: { ok: false, message: "Check your fleet details.", errors: { fleetSize: ["Enter your current fleet size."] } },
        });
        return;
      }
      if (requests === 2) {
        await route.fulfill({ status: 502, json: { ok: false, message: "Delivery temporarily unavailable." } });
        return;
      }
      const enquiry = route.request().postDataJSON();
      assert.equal(enquiry.website, "https://example.com");
      assert.equal(enquiry.businessType, "black-car");
      assert.equal(enquiry.consent, true);
      assert.equal(enquiry.fleetSize, "5");
      assert.equal(enquiry.monthlyAdSpend, "Under $2,500");
      assert.equal(enquiry.context, "We mainly serve airport transfers.");
      await page.context().addCookies([{ name: "luxy-enquiry-received", value: "1", url: base + "/thank-you" }]);
      await route.fulfill({ json: { ok: true } });
    });
    await page.locator("#enquiry").evaluate((element) => {
      element.requestSubmit();
      element.requestSubmit();
    });
    await page.getByText("Enter your current fleet size.").waitFor();
    assert.equal(await page.getByLabel("Fleet size").inputValue(), "4");
    await page.getByLabel("Fleet size").fill("5");
    await send.click();
    await page.getByText("Delivery temporarily unavailable.").waitFor();
    assert.equal(await page.getByLabel("Business name").inputValue(), "Test Transportation");
    await send.click();
    await page.getByRole("heading", { name: "Thank you for getting in touch." }).waitFor();
    assert.equal(requests, 3);
  } finally { await page.close(); }
});
