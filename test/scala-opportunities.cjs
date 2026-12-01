// Guard against text overlapping the links when opportunity descriptions grow.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    assert.equal((await page.goto(`${base}/opportunities/`)).status(), 200);
    assert.match(await page.locator("main").innerText(), /generally do not offer funded in-person internships or master’s thesis projects/);
    for (const theme of ["light", "dark"]) {
      await page.evaluate((theme) => (document.documentElement.dataset.theme = theme), theme);
      await page.waitForTimeout(900);
      for (const scale of [100, 200]) {
        await page.evaluate((scale) => (document.documentElement.style.fontSize = `${scale}%`), scale);
        for (const width of [320, 390, 768, 1024, 1440]) {
          await page.setViewportSize({ width, height: 1000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(350);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${theme} ${scale}% ${width}`);
          const links = [];
          for (const section of await page.locator(".scala-opportunities-grid > section").all()) {
            const list = await section.locator(".scala-opportunity-links").boundingBox();
            links.push(list.y);
            for (const paragraph of await section.locator("p").all()) {
              const box = await paragraph.boundingBox();
              assert.ok(
                box.y + box.height <= list.y + 1,
                `Text stays above links: ${theme} ${scale}% ${width}: paragraph bottom ${box.y + box.height}, links top ${list.y}`
              );
            }
          }
          if (width >= 992) assert.ok(Math.max(...links) - Math.min(...links) < 2, "Desktop link lists align");
        }
      }
    }
    console.log("Opportunities passed: funding wording, clear and aligned link lists, both themes, five widths, and 200% text.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
