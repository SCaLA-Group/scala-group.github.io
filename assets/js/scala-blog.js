// Filter the published cards in place; their ordinary tag archives remain a no-JS fallback.
(() => {
  const browser = document.querySelector("[data-blog-browser]");
  if (!browser) return;
  const tagAliases = JSON.parse(browser.dataset.blogTagAliases || "{}");
  const canonicalTag = (tag) => tagAliases[tag] || tag;
  const form = browser.querySelector("[data-blog-filters]");
  const fields = Object.fromEntries(["q", "category", "tag", "year"].map((name) => [name, form.elements.namedItem(name)]));
  const count = browser.querySelector("[data-blog-count]");
  const empty = browser.querySelector("[data-blog-empty]");
  const clear = browser.querySelector("[data-blog-clear]");
  const normalize = (value) =>
    value
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .replace(/[‘’]/g, "'")
      .replace(/[‐‑‒–—−]/g, "-")
      .toLocaleLowerCase("en-US");
  const cards = [...browser.querySelectorAll("[data-blog-post]")].map((node) => ({
    node,
    text: normalize(node.dataset.blogText),
    categories: JSON.parse(node.dataset.blogCategories),
    tags: JSON.parse(node.dataset.blogTags).map(canonicalTag),
    year: node.dataset.blogYear,
  }));
  const apply = (updateUrl = true) => {
    const words = normalize(fields.q.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const matches =
        words.every((word) => card.text.includes(word)) &&
        (!fields.category.value || card.categories.includes(fields.category.value)) &&
        (!fields.tag.value || card.tags.includes(fields.tag.value)) &&
        (!fields.year.value || card.year === fields.year.value);
      card.node.hidden = !matches;
      if (matches) visible++;
    }
    const filtered = Object.values(fields).some((field) => field.value.trim());
    const noun = cards.length === 1 ? "post" : "posts";
    const message = filtered ? `Showing ${visible} of ${cards.length} ${noun}` : `${cards.length} ${noun}`;
    if (count.textContent !== message) count.textContent = message;
    empty.hidden = visible !== 0;
    clear.disabled = !filtered;
    if (updateUrl) {
      const url = new URL(window.location.href);
      for (const [name, field] of Object.entries(fields)) {
        const value = field.value.trim();
        if (value) url.searchParams.set(name, value);
        else url.searchParams.delete(name);
      }
      if (url.href !== window.location.href) window.history.replaceState(null, "", url);
    }
  };
  const restore = () => {
    const params = new URLSearchParams(window.location.search);
    for (const [name, field] of Object.entries(fields)) {
      const value = params.get(name) || "";
      field.value = name === "tag" ? canonicalTag(value) : value;
    }
    apply();
  };
  form.addEventListener("submit", (event) => event.preventDefault());
  fields.q.addEventListener("input", () => apply());
  for (const name of ["category", "tag", "year"]) fields[name].addEventListener("change", () => apply());
  clear.addEventListener("click", () => {
    for (const field of Object.values(fields)) field.value = "";
    apply();
    fields.q.focus();
  });
  browser.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-blog-tag]");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fields.tag.value = link.dataset.blogTag;
    apply();
  });
  window.addEventListener("popstate", restore);
  restore();
  form.hidden = false;
})();
