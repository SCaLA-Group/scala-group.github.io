// Topic pages render complete curated lists, with normal bibliography controls and a no-JS fallback.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
const topics = JSON.parse(
  execFileSync("ruby", ["-ryaml", "-rjson", "-e", 'puts JSON.generate(YAML.load_file("_data/publication_topics.yml"))'], { encoding: "utf8" })
);
const visuals = JSON.parse(
  execFileSync(
    "ruby",
    [
      "-ryaml",
      "-rjson",
      "-e",
      'puts JSON.generate({"visuals"=>YAML.load_file("_data/research_topic_visuals.yml"),"themes"=>YAML.load_file("_data/research_themes.yml"),"gallery"=>YAML.load_file("_data/research_gallery.yml")})',
    ],
    { encoding: "utf8" }
  )
);
function figureFor(topic) {
  const visual = visuals.visuals[topic.visual];
  if (visual.theme) return visuals.themes.find((theme) => theme.id === visual.theme).visual;
  if (visual.gallery_title) return visuals.gallery.find((slide) => slide.title === visual.gallery_title);
  return visual;
}
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    for (const [id, topic] of Object.entries(topics)) {
      const response = await page.goto(`${base}${topic.url}`);
      assert.equal(response.status(), 200, id);
      assert.equal(await page.locator("h1").innerText(), topic.title);
      const topicImage = page.locator(".scala-topic-intro figure img");
      await topicImage.waitFor();
      await page.waitForFunction(() => {
        const image = document.querySelector(".scala-topic-intro figure img");
        return image.complete && image.naturalWidth > 0;
      });
      assert.ok((await topicImage.getAttribute("alt")).length > 10, `Figure alternative: ${id}`);
      const visual = figureFor(topic);
      if (visual.license_url) {
        assert.equal(
          await page.locator(`.scala-topic-intro figcaption a[href="${visual.license_url}"]`).count(),
          1,
          `Documented figure license: ${id}`
        );
      } else {
        assert.equal(
          await page.locator('.scala-topic-intro figcaption a[href*="creativecommons.org"]').count(),
          0,
          `No invented figure license: ${id}`
        );
      }
      assert.ok((await page.locator(".scala-topic-intro figcaption").innerText()).includes(visual.credit), `Figure credit: ${id}`);
      assert.match(await page.locator("#bibsearch").getAttribute("placeholder"), /status/);
      const keys = await page
        .locator("ol.bibliography > li")
        .evaluateAll((items) => items.map((item) => item.querySelector(".title").closest("[id]").id));
      assert.deepEqual(keys.sort(), [...topic.publications].sort(), `Complete list: ${id}`);
      assert.equal(await page.locator(".scala-publication-status").count(), keys.length);
      assert.equal(await page.locator(".scala-year-group:not([open])").count(), 0, `All matching years shown: ${id}`);
      assert.equal(await page.locator('.scala-breadcrumb a[href="/al-folio/research/"]').count(), 1);
      assert.equal(await page.locator('.scala-breadcrumb a[href="/al-folio/publications/"]').count(), 0);
      assert.equal(await page.locator(".scala-page-header #bibsearch").count(), 0);
      assert.equal(await page.locator('section[aria-labelledby="related-publications"] #bibsearch').count(), 1);
      assert.equal(await page.locator(".scala-year-nav").count(), 0);
      assert.equal(await page.locator(".scala-context-nav a[aria-current]").innerText(), id === "frosch" ? "Software" : "Research directions");
      assert.ok(await page.locator('#navbarNav a[href="/al-folio/research/"]').evaluate((link) => link.closest("li").classList.contains("active")));
      for (const width of [320, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${id}: ${width}`);
        const placement = await page.evaluate(() => {
          const text = document.querySelector(".scala-topic-intro-text").getBoundingClientRect();
          const figure = document.querySelector(".scala-topic-intro figure").getBoundingClientRect();
          return { below: figure.top >= text.bottom, right: figure.left >= text.right };
        });
        assert.ok(width < 768 ? placement.below : placement.right, `Topic figure placement: ${id}, ${width}`);
      }
    }
    await page.goto(`${base}/research/topics/epidemiology/`);
    await page.locator("#bibsearch").fill("Grimm");
    await page.waitForTimeout(400);
    assert.equal(await page.locator("ol.bibliography > li:visible").count(), 1);
    await page.locator("#bibsearch").fill("");
    await page.waitForTimeout(400);
    assert.equal(await page.locator("ol.bibliography > li:visible").count(), 2);
    await page.goto(`${base}/research/`);
    const topicLinks = await page
      .locator('.scala-research-theme a[href*="/research/topics/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    const overviewTopics = Object.entries(topics).filter(([, topic]) => topic.research_overview !== false);
    assert.deepEqual(
      [...new Set(topicLinks)].sort(),
      overviewTopics.map(([, topic]) => `/al-folio${topic.url}`).sort(),
      "Research links match the selected overview topics"
    );
    assert.ok(topics["physics-informed-learning"].publications.includes("Visser:2026:PAC"), "Adaptive sampling remains part of the broader topic");
    await page.getByRole("link", { name: "Epidemiology", exact: true }).click();
    assert.ok(page.url().endsWith("/research/topics/epidemiology/"));
    await page.goto(`${base}/software/`);
    await page.locator('#frosch a[href="/al-folio/software/frosch/"]').click();
    assert.ok(page.url().endsWith("/software/frosch/"));
    await page.locator('a[href="/al-folio/software/#frosch"]').waitFor({ state: "attached" });
    assert.equal(await page.locator('a[href="/al-folio/software/#frosch"]').count(), 1, "FROSch papers return to Software");
    for (const [id, topic] of Object.entries(topics)) {
      await page.goto(`${base}/publications/topics/${id}/`);
      await page.waitForURL(`${base}${topic.url}`);
      assert.equal(await page.locator("h1").innerText(), topic.title, `Legacy topic redirects: ${id}`);
    }
    const fallback = await browser.newContext({ javaScriptEnabled: false });
    const noJs = await fallback.newPage();
    await noJs.goto(`${base}/research/topics/biomedical-modeling/`);
    assert.equal(await noJs.locator("ol.bibliography > li:visible").count(), topics["biomedical-modeling"].publications.length);
    await fallback.close();
    console.log(
      "Publication topics passed: exact curated lists, all matching years, Research links, search, breadcrumbs, responsive layout, and no-JS rendering."
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
