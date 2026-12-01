// Verify DOI-matched, cached citation information without relying on the live API.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const cache = require("../_data/publication_citations.json");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`${base}/publications/`);
    await page.waitForSelector(".scala-citation-count");
    const entries = Object.entries(cache.papers);
    assert.equal(await page.locator(".scala-citation-count").count(), entries.length);
    for (const [key, paper] of entries) {
      const link = page.locator(`[id="${key}"] .scala-citation-count`);
      assert.match(await link.textContent(), new RegExp(`Cited by ${paper.count}\\s+·\\s+OpenAlex`));
      assert.equal(await link.getAttribute("href"), paper.url);
      assert.match(await link.getAttribute("aria-label"), /updated/);
      assert.match(await link.getAttribute("title"), /Coverage differs/);
      assert.equal(await link.locator("xpath=..").getAttribute("class"), "links", "Counts share the existing action row");
    }
    const unknown = page.locator(".bibliography > li").filter({ hasNot: page.locator(".scala-citation-count") });
    assert.ok((await unknown.count()) > 0, "Unknown counts remain absent");
    const sampleKey = entries.find(([, value]) => value.count > 0)[0];
    await page.goto(`${base}/publications/#${sampleKey}`);
    await page.waitForFunction((id) => document.getElementById(id)?.closest("details")?.open, sampleKey);
    const sample = page.locator(`[id="${sampleKey}"]`);
    assert.equal(await sample.locator(".scala-citation-count").isVisible(), true);
    assert.equal(
      await sample.evaluate(
        (el) =>
          Math.abs(
            el.querySelector('a[href^="https://doi.org/"]').getBoundingClientRect().top -
              el.querySelector(".scala-citation-count").getBoundingClientRect().top
          ) < 2
      ),
      true,
      "DOI and citations stay on one row on desktop"
    );
    for (const theme of ["light", "dark"]) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        await page.waitForTimeout(350);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${theme}, ${width}px`);
      }
    }
    await page.screenshot({ path: "/tmp/scala-publication-citations.png", fullPage: false });
    const nojs = await browser.newContext({ javaScriptEnabled: false });
    const fallback = await nojs.newPage();
    await fallback.goto(`${base}/publications/`);
    assert.equal(await fallback.locator(".scala-citation-count").count(), entries.length, "Citation data needs no JavaScript or third-party embed");
    await nojs.close();
    console.log(
      `Citation display passed: ${entries.length} verified counts, source links, unknown counts, action-row layout, themes, responsive widths, and no-JS rendering.`
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
