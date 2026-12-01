const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { chromium } = require("playwright");
const base = process.env.SCALA_PREVIEW_URL || "http://localhost:8080/al-folio";
const data = JSON.parse(
  execFileSync(
    "ruby",
    [
      "-ryaml",
      "-rjson",
      "-e",
      'puts JSON.generate({"relations"=>YAML.load_file("_data/student_publications.yml"),"projects"=>YAML.load_file("_data/teaching.yml")["projects"]})',
    ],
    { encoding: "utf8" }
  )
);
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`${base}/publications/`);
    for (const [id, relation] of Object.entries(data.relations)) {
      const project = data.projects.find((project) => project.id === id);
      assert.ok(project, `Known project: ${id}`);
      for (const key of relation.publications) {
        const paper = page.locator(`[id="${key}"]`);
        assert.equal(await paper.count(), 1, `Known publication: ${key}`);
        assert.equal(await paper.locator(`[data-student-project="${id}"]`).getAttribute("href"), `${new URL(base).pathname}${project.url}`);
      }
    }
    assert.equal(
      await page.locator('[id="Verburg:2026:PIS"] [data-student-project]').count(),
      0,
      "Later unrelated work must not be assigned to a master's project by author name"
    );
    for (const [id, relation] of Object.entries(data.relations)) {
      const project = data.projects.find((project) => project.id === id);
      assert.equal((await page.goto(`${base}${project.url}`)).status(), 200);
      for (const key of relation.publications) {
        assert.equal(
          await page.locator(`section[aria-labelledby="project-publications"] a[href="${new URL(base).pathname}/publications/#${key}"]`).count(),
          1,
          `Project-to-paper link: ${id}`
        );
      }
      for (const width of [320, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${id}: ${width}px`);
      }
    }
    for (const category of ["master-thesis-projects", "honours-projects"]) {
      await page.goto(`${base}/teaching/${category}/`);
      for (const [id, relation] of Object.entries(data.relations)) {
        const project = data.projects.find((project) => project.id === id);
        if (project.category === category)
          assert.equal(
            await page.locator(`#project-${id} a[href="${new URL(base).pathname}/publications/#${relation.publications[0]}"]`).count(),
            1,
            `Compact archive link: ${id}`
          );
      }
    }
    await page.goto(`${base}/opportunities/`);
    assert.match(
      await page.locator('section[aria-labelledby="student-opportunities"]').innerText(),
      /generally do not offer funded in-person internships/
    );
    assert.match(
      await page.locator('section[aria-labelledby="student-opportunities"]').innerText(),
      /Funded opportunities are advertised as vacancies/
    );
    await page.goto(`${base}/research/`);
    assert.equal(
      await page
        .locator(
          'a[href="https://www.tudelft.nl/en/eemcs/the-faculty/departments/applied-mathematics/numerical-analysis/events/seminars-in-numerical-analysis"]'
        )
        .count(),
      1
    );
    console.log(
      `Passed ${Object.keys(data.relations).length} curated student-project/publication pairs, compact archive links, funding wording, and the NA seminar link.`
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
