const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`${base}/publications/`);
    const authorLink = (name) =>
      page
        .locator(".author a")
        .filter({ hasText: new RegExp(`^${name.replaceAll(" ", "\\s+")}$`) })
        .first();
    for (const [name, url] of [
      ["Axel Klawonn", "https://numerik.uni-koeln.de"],
      ["Victorita Dolean", "https://www.victoritadolean.com/"],
      ["Lea Saßmannshausen", "https://numerik.uni-koeln.de/arbeitsgruppe/dr-l-sassmannshausen"],
      ["Martin J. Kühn", "https://www.martinkuehn.eu/research/"],
      ["Alexander Heinlein", "/al-folio/people/alexander-heinlein/"],
    ])
      assert.equal(await authorLink(name).getAttribute("href"), url, name);
    assert.equal(await page.locator("[data-author-toggle] a").count(), 0, "Author links must not be nested in a button");
    const extras = page
      .locator("[data-authors-extra]")
      .filter({ has: page.locator('a[href^="https://"]') })
      .first();
    const id = await extras.getAttribute("id");
    const button = page.locator(`[data-author-toggle][aria-controls="${id}"]`);
    const year = button.locator("xpath=ancestor::details[1]");
    if (await year.count())
      await year.evaluate((node) => {
        node.open = true;
      });
    assert.equal(await extras.isVisible(), false);
    await button.focus();
    await page.keyboard.press("Enter");
    assert.equal(await extras.isVisible(), true);
    assert.equal(await extras.locator('a[href^="https://"]').first().isVisible(), true);
    assert.equal(await button.getAttribute("aria-expanded"), "true");
    await page.keyboard.press("Enter");
    assert.equal(await extras.isVisible(), false);
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Overflow at ${width}px`);
    }
    const noScript = await browser.newPage({ javaScriptEnabled: false });
    await noScript.goto(`${base}/publications/`);
    const fullAuthors = noScript.locator("[data-authors-extra]").first();
    assert.equal(await fullAuthors.isVisible(), true, "Complete author list without JavaScript");
    assert.equal(await fullAuthors.locator("a").first().isVisible(), true, "Co-author links work without JavaScript");
    assert.equal(await noScript.locator("[data-author-toggle]").first().isVisible(), false, "No inactive author control");
    await noScript.close();
    console.log("Co-author links, internal profile precedence, keyboard expansion, and no-JS fallback passed.");
  } finally {
    await browser.close();
  }
})();
