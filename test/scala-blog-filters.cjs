const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`${base}/blog/`);
    const form = page.getByRole("search", { name: "Blog posts" });
    await form.waitFor({ state: "visible" });
    const query = form.getByRole("searchbox", { name: "Search posts" });
    const category = form.getByLabel("Category", { exact: true });
    const tag = form.getByLabel("Tag", { exact: true });
    const year = form.getByLabel("Year", { exact: true });
    const clear = form.getByRole("button", { name: "Clear filters" });
    const visible = () => page.locator("[data-blog-post]:visible");
    const count = page.getByRole("status");
    assert.equal(await visible().count(), 8);
    const originalWidth = (await visible().first().boundingBox()).width;
    assert.equal(await tag.getByRole("option", { name: "Scientific machine learning", exact: true }).count(), 1, "Tag options use readable labels");
    assert.equal(await clear.isDisabled(), true);
    await query.fill("Hajibeygi");
    assert.equal(await visible().count(), 1, "Search finds a name in the full post body");
    assert.match(await visible().innerText(), /Lorentz Center/);
    assert.ok((await visible().boundingBox()).width <= originalWidth + 2, "A single result retains normal card width");
    assert.equal(await count.innerText(), "Showing 1 of 8 posts");
    await query.fill("master's thesis");
    assert.equal(await visible().count(), 1, "Straight and curly apostrophes match");
    await query.fill("JÚLIA PÉLZER");
    assert.equal(await visible().count(), 1, "Search ignores case and accents and matches all words");
    await clear.click();
    assert.equal(await query.evaluate((node) => node === document.activeElement), true, "Clear returns keyboard focus to search");
    await tag.selectOption("scientific-machine-learning");
    assert.equal(await visible().count(), 5, "SciML and scientific-machine-learning share one topic filter");
    await clear.click();
    await category.selectOption("Workshops");
    assert.equal(await visible().count(), 5);
    await tag.selectOption("geoscience");
    await year.selectOption("2026");
    await query.fill("carbon storage");
    assert.equal(await visible().count(), 1, "Search, category, tag, and year combine");
    await year.selectOption("2024");
    assert.equal(await visible().count(), 0);
    assert.equal(await page.locator("[data-blog-empty]").isVisible(), true);
    assert.equal(await count.innerText(), "Showing 0 of 8 posts");
    await clear.focus();
    await page.keyboard.press("Enter");
    assert.equal(await visible().count(), 8);
    assert.equal(await page.locator("[data-blog-empty]").isVisible(), false);
    assert.equal(new URL(page.url()).search, "");
    await page.locator('.scala-blog-tags a[data-blog-tag="ellis"]').click();
    assert.equal(await visible().count(), 1, "Clicking a tag filters cards in place");
    assert.equal(await tag.inputValue(), "ellis");
    assert.equal(new URL(page.url()).searchParams.get("tag"), "ellis");
    await page.goto(`${base}/blog/?tag=sciml`);
    await form.waitFor({ state: "visible" });
    assert.equal(await visible().count(), 5, "Legacy tag URLs restore the canonical topic");
    assert.equal(await tag.inputValue(), "scientific-machine-learning");
    await page.goto(`${base}/blog/?q=Hadi&category=Workshops&tag=geoscience&year=2026`);
    await form.waitFor({ state: "visible" });
    assert.equal(await visible().count(), 1, "Shared URLs restore every filter");
    await visible().locator("h2 a").click();
    await page.goBack();
    await form.waitFor({ state: "visible" });
    assert.equal(await query.inputValue(), "Hadi");
    assert.equal(await visible().count(), 1, "Returning from a post preserves filters");
    await clear.click();
    for (const theme of ["light", "dark"]) {
      await page.evaluate((theme) => (document.documentElement.dataset.theme = theme), theme);
      await page.waitForTimeout(900);
      for (const scale of [100, 200]) {
        await page.evaluate((scale) => (document.documentElement.style.fontSize = `${scale}%`), scale);
        for (const width of [320, 390, 768, 1440]) {
          await page.setViewportSize({ width, height: 1000 });
          await page.waitForTimeout(350);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${theme} ${scale}% ${width}`);
          assert.equal(await form.isVisible(), true);
        }
      }
    }
    const context = await browser.newContext({ javaScriptEnabled: false });
    const fallback = await context.newPage();
    await fallback.goto(`${base}/blog/`);
    assert.equal(await fallback.locator("[data-blog-filters]").isVisible(), false);
    assert.equal(await fallback.locator("[data-blog-post]:visible").count(), 8);
    await fallback.locator('.scala-blog-tags a[data-blog-tag="ellis"]').click();
    assert.ok(fallback.url().endsWith("/blog/tag/ellis/"), "Tags remain native archive links without JavaScript");
    assert.match(await fallback.locator("main").innerText(), /Bringing the Delft machine learning community together/);
    await context.close();
    console.log(
      "Blog filters passed: full-text and accent-insensitive search, combined filters, tag clicks, empty/reset states, shared URLs, Back, keyboard, responsive/200% text, and no-JS archives."
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
