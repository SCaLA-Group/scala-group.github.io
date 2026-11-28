# Publication citation counts

The publication list shows a compact **Cited by N · OpenAlex** link in the existing DOI/Bib/action row. It links to the OpenAlex work record. Hover text and the accessible label give the date of the individual count; the tooltip also explains that database coverage differs from Google Scholar and other indexes. Counts are not combined across databases and are not a quality assessment.

## Data and matching

`_data/publication_citations.json` is a local cache, initially fetched November 28, 2026: 72 of the 99 bibliography entries have a verified DOI match. Unknown counts are omitted; a confirmed zero is displayed as zero. The legacy `_data/citations.yml` is starter/demo Google Scholar data and is not used by this feature.

`bin/update-publication-citations.rb` reads the bibliography with the existing BibTeX gem and requests OpenAlex's [`cited_by_count`](https://help.openalex.org/data/works/attributes/#cited_by_count), in batches of 20 exact DOIs. It never uses approximate title matching. A publication DOI takes priority; an arXiv DOI is used when the entry has an `arxiv` field and no publication DOI. Unmatched or secondary-DOI-only results are omitted rather than assigned to another work. Cached titles provide an audit trail; they do not replace bibliography titles.

The template verifies that the cached lookup DOI still matches the entry before showing a count, including on member publication lists. Changing an entry's DOI therefore cannot silently retain its previous work's count. Talks have no matching cache entries and get no citation link.

## Refresh

Run from the repository root:

```bash
bundle exec ruby bin/update-publication-citations.rb
bundle exec jekyll build --baseurl /al-folio
```

The deployment workflow also refreshes counts before building and runs every Monday. The scheduled build publishes updated counts without committing generated data back to the source branch. This schedule becomes active after the workflow changes reach the repository's default branch. Visitors make no API requests, and builds can use the committed cache without network access. Basic API use currently needs no key; see [OpenAlex authentication](https://help.openalex.org/api/authentication/).

On a failed request, previously verified records from that batch retain their **original** dates, provided their DOI is unchanged. The updater returns a failure status for partial failures, and deployment continues with the cache. A complete failure leaves the cache untouched. Successfully queried but unmatched records are omitted; they are never converted to zero. No Google Scholar scraping or paid API is required.

## Verification

```bash
PLAYWRIGHT_BROWSERS_PATH=/tmp/scala-playwright node test/scala-citations.cjs
```

The browser check compares every rendered count and source URL with the cache, checks missing-count behavior, the compact action row, direct links, both themes, mobile widths, and rendering without JavaScript. `test/scala-years.cjs` covers the existing bibliography archive/filter controls.
