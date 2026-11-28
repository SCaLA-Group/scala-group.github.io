const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`${base}/blog/`);
    assert.equal(
      await page.locator(".scala-blog-card").count(),
      8,
      "Three historical workshops, four 2026 event reports, and the group photo story are published"
    );
    for (const card of await page.locator(".scala-blog-card").all()) {
      assert.equal(await card.locator(":scope > a > img").count(), 1, "Every published post has one preview image");
      const arrow = card.locator(".scala-blog-card-arrow");
      assert.equal(await arrow.count(), 1, "Every card has one compact arrow link");
      assert.equal(await arrow.getAttribute("href"), await card.locator("h2 a").getAttribute("href"));
      assert.match(await arrow.getAttribute("aria-label"), /^Read post: .+/);
      assert.equal(await arrow.locator('svg[aria-hidden="true"]').count(), 1);
    }
    const posts = await page.locator(".scala-blog-card h2 a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    for (const path of ["/blog/", ...posts.map((url) => url.replace("/al-folio", ""))]) {
      const response = await page.goto(`${base}${path}`);
      assert.equal(response.status(), 200);
      if (path === "/blog/2023/eurotug2023/") {
        assert.equal(await page.locator('main a[href="https://eurotug.github.io/2023_delft.html"]').count(), 2);
        assert.equal(
          await page.locator('main a[href="https://eurotug.github.io/"]').count(),
          0,
          "2023 programme links stay with the archived meeting"
        );
      }
      const photoCounts = { "/blog/2026/group-photos/": 3, "/blog/2024/cominds-workshop-2024/": 8, "/blog/2023/eurotug2023/": 1 };
      if (photoCounts[path])
        assert.equal(await page.locator(".post-content img").count(), photoCounts[path], "Approved event and group photos remain visible");
      for (const image of await page.locator("main img").all()) {
        await image.evaluate((img) => img.decode());
        assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
      }
      for (const width of [320, 390, 768, 1100, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${path}: ${width}px`);
      }
    }
    await page.goto(`${base}/`);
    assert.equal(await page.locator(".scala-home-blog h3 a").getAttribute("href"), posts[0], "Homepage features the newest published story");
    assert.equal(posts[0], "/al-folio/blog/2026/group-photos/", "The latest story is featured first");
    const feed = await (await page.request.get(`${base}/feed.xml`)).text();
    assert.ok(feed.includes("COMinDS Workshop 2024"));
    assert.ok(feed.includes("EuroTUG 2023"));
    for (const slug of [
      "lorentz-sciml-geoscience",
      "siam-pp26",
      "ellis-delft-symposium",
      "group-photos",
      "hpsf-community-summit",
      "sciml-academia-and-beyond",
    ]) {
      assert.ok(feed.includes(slug), `Event post in feed: ${slug}`);
    }
    assert.ok(!feed.includes("Learning to solve equations"), "Removed spotlight stays out of the feed");
    assert.ok(!feed.includes("a post with"), "Starter demo posts stay unpublished");
    const search = await (await page.request.get(`${base}/assets/search-index.json`)).json();
    assert.equal(search.filter((entry) => entry?.section === "Blog").length, 8);
    assert.ok(!JSON.stringify(search).includes("learning-to-solve-equations"), "Removed spotlight stays out of search");
    await page.goto(`${base}/news/group-growth/`);
    assert.equal(
      await page.locator('.scala-header-meta a[href="/al-folio/news/"]').count(),
      1,
      "News dates link to News rather than an empty blog year"
    );
    for (const path of ["/blog/2024/", "/blog/2023/", "/blog/category/workshops/"]) {
      assert.equal((await page.request.get(`${base}${path}`)).status(), 200, `Archive ${path}`);
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`${base}/blog/`);
    await page.screenshot({ path: "/tmp/scala-blog-desktop.png", fullPage: true });
    await page.goto(`${base}/blog/2024/cominds-workshop-2024/`);
    await page.setViewportSize({ width: 390, height: 1000 });
    for (const image of await page.locator(".post-content img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img) => img.decode());
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: "/tmp/scala-blog-story-mobile.png", fullPage: true });
    console.log("Blog checks passed: eight stories, feed, search, archives and responsive layouts.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
