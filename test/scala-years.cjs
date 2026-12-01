const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    for (const section of ["talks", "publications"]) {
      await page.goto(`${base}/${section}/`);
      await page.waitForSelector(".scala-year-group");
      assert.equal(await page.locator(".publications .bibliography .title:not(h3)").count(), 0, "Entry titles belong to the heading outline");
      const groups = page.locator(".scala-year-group");
      assert.ok((await groups.count()) > 2);
      assert.equal(await page.locator(".scala-year-group[open]").count(), 1);
      assert.equal(await groups.first().getAttribute("open"), "");
      if (section === "talks") {
        const eventBadges = await page.locator(".scala-talks .abbr .badge").allTextContents();
        assert.equal(eventBadges.length, 178);
        assert.ok(eventBadges.every((label) => !/^(Seminar|Workshop|Colloq\.|HPC school|DD school)$/.test(label.trim())));
        assert.equal((await page.locator('[id="Heinlein:2017:DD24:ACS"]').locator("xpath=..").locator(".abbr .badge").textContent()).trim(), "DD24");
        assert.match(await page.locator("#bibsearch").getAttribute("placeholder"), /type/);
        assert.equal(await page.locator(".scala-talk-type").count(), 177);
        assert.equal(await page.locator('.scala-talk-type[data-talk-type="keynote"]').count(), 1);
        assert.equal(await page.locator('.scala-talk-type[data-talk-type="plenary"]').count(), 7);
        assert.equal(await page.locator('.scala-talk-type[data-talk-type="minisymposium"]').count(), 5);
        for (const badge of await page.locator(".scala-talk-type").all()) {
          assert.equal(await badge.evaluate((element) => element.parentElement.classList.contains("links")), true);
        }
        await page.locator("#bibsearch").fill("minisymposium");
        await page.waitForTimeout(400);
        assert.equal(await page.locator(".scala-year-group:visible ol > li:visible").count(), 5);
        await page.locator("#bibsearch").fill("");
        await page.waitForTimeout(400);
      }
      if (section === "publications") {
        const poster = page.locator('[id="Pelzer:2025:FLE"]');
        assert.equal((await poster.locator(".scala-publication-status").textContent()).trim(), "Accepted poster");
        assert.ok(!(await page.locator('[id="Kalvankar:2026:SBE"]').textContent()).includes("is first author"));
        assert.match(await page.locator("#bibsearch").getAttribute("placeholder"), /status/);
        await page.locator("#bibsearch").fill("submitted");
        await page.waitForTimeout(400);
        const visibleEntries = page.locator(".scala-year-group:visible ol > li:visible");
        assert.ok((await visibleEntries.count()) > 0);
        for (const entry of await visibleEntries.all()) {
          assert.equal((await entry.locator(".scala-publication-status").textContent()).trim(), "Submitted");
        }
        await page.locator("#bibsearch").fill("");
        await page.waitForTimeout(400);
      }
      const yearShortcut = page.locator("[data-bibliography-year-nav] a").nth(1);
      await yearShortcut.focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(350);
      assert.equal(await groups.nth(1).getAttribute("open"), "", "Year shortcut reveals the older group");
      assert.equal(await page.locator("#bibsearch").inputValue(), "", "Year navigation is distinct from filtering");
      await page.goto(`${base}/${section}/`);
      await page.waitForSelector(".scala-year-group");
      assert.equal(await page.locator(".publications .bibliography .title:not(h3)").count(), 0, "Entry titles belong to the heading outline");
      const older = groups.nth(1);
      await older.locator("summary").focus();
      await page.keyboard.press("Enter");
      assert.equal(await older.getAttribute("open"), "");
      await page.keyboard.press("Enter");
      assert.equal(await older.getAttribute("open"), null);
      const year = (await older.locator("h2").innerText()).trim();
      const id = await older.locator("ol > li [id]").first().getAttribute("id");
      await page.locator("#bibsearch").fill(year);
      await page.waitForTimeout(400);
      assert.equal(await older.getAttribute("open"), "");
      assert.equal(await older.isVisible(), true);
      await page.locator("#bibsearch").fill("no-such-entry-unique-zzzz");
      await page.waitForTimeout(400);
      assert.equal(await page.locator(".scala-year-group:visible").count(), 0);
      await page.locator("#bibsearch").fill("");
      await page.waitForTimeout(400);
      assert.equal(await page.locator(".scala-year-group[open]").count(), 1);
      await page.goto(`${base}/${section}/#${id}`);
      await page.waitForFunction((id) => document.getElementById(id)?.closest("details")?.open, id);
      assert.equal(await page.locator(`[id="${id}"]`).isVisible(), true);
      await page.goto(`${base}/${section}/#${year}`);
      await page.waitForTimeout(400);
      assert.equal(await page.locator("#bibsearch").inputValue(), year);
      assert.equal(await groups.nth(1).getAttribute("open"), "");
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${section} ${width}`);
      }
    }
    await page.goto(`${base}/talks/`);
    await page.screenshot({ path: "/tmp/scala-talks-years.png", fullPage: true });
    const nojs = await browser.newContext({ javaScriptEnabled: false });
    const plain = await nojs.newPage();
    await plain.goto(`${base}/talks/`);
    assert.ok((await plain.locator("h2.bibliography:visible").count()) > 2);
    await nojs.close();
    console.log(
      "Year lists passed: latest-year default, keyboard expansion, all-year search, clearing, direct links, responsive layout and no-JS fallback."
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
