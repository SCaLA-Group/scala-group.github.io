# SCaLA website first version

The site uses the al-folio v1 starter, locked runtime gems, Jekyll collections, native page/about layouts, and Jekyll Scholar. No replacement framework or local Tailwind build is introduced.

Content reference: https://searhein.github.io/ and its repository at commit `818117391c61abfdd0fc355c4ffc8c4b1c9aef05`. People, active projects, research themes, software, and bibliography are adapted from that source. The Group page includes faculty, postdocs, PhD candidates, master’s and bachelor’s students, internship students, visitors, and alumni from both former-member and former-student categories. Membership and opportunities should be reviewed before public launch. Individual member pages are generated under `_pages/people/`. Where the existing personal group directory supplies a real portrait, the same public image source is used; card portraits use a consistent 2:3 format. Members without a reliable portrait use matching initials tiles.

The paper and talk bibliographies originate from the personal website and are now curated here, including owner-confirmed corrections to speakers and group relevance. The 63 bibliography-linked PDFs, slides, and posters migrated from the personal site are served locally; their original bytes and checksums are recorded in [the download manifest](DOWNLOAD_MIGRATION.json). Bibliographic content is preserved. The starter sample collections are excluded; the project and news collections contain actual group content.

Brand colours use the supplied SCaLA logo values: `color1 = #0076C2` and `color2 = color1!80!black` (`#005E9B`). The appended CSS rules in `assets/css/main.scss` retain the complete gem entry imports and use these colours for the site accents. Keep `.al-folio-overrides.yml` under version control and audit it when upgrading gems.

The local Docker preview builds from a container-local source snapshot and serves at `http://localhost:8080/al-folio/`. The source website remains on codex/website-al-folio-v1. Do not push or merge GitHub main, run a Pages deployment, or publish publicly without an explicit request.

Homepage highlights are derived from the bibliography with `bundle exec ruby bin/update-homepage.rb`. The “Research highlights” cards use entries marked `recent`, sorted by year/month, retaining bibliography order for ties. Dates are bibliographic dates and may reflect acceptance or publication rather than the first preprint. The generator derives titles, authors, dates, and status from BibTeX and preserves all curated talk fields. Deployment refreshes it before building; `--check` detects stale publication metadata. Talk highlights remain separately curated, with one shown on the homepage and a link to the complete entry. Homepage authors use natural first-name/last-name order. LinkedIn uses the existing profile URL from the personal site's configuration; no scraped posts or invented group account is used. Specific post links or a SCaLA LinkedIn URL can be added when supplied. Opportunities link to maintained vacancy/project listings without claiming unverified jobs. Home and Group remain separate pages.

The SCaLA logo source supplied by the group is preserved under `docs/branding/`. The web wordmark uses the same nine-node network, SCaLA lettering, and colours. It is used sparingly on Home, while the network mark is used as the favicon.

The portrait scan of the personal group directory found reliable portrait references for Alexander Heinlein, Amirreza (Pouyan) Sadat Madani, Arturo De Marinis, Corné Verburg, Filipe Antônio Cumaru Silva Alves, Giacomo Bottacini, Ksenia Slepova, Sahir Sujahudeen, Shreyas Prashanth, and Yuhuang Meng. Shivang Sachar's listed EPFL image URL is time-limited and was already expired, so it is intentionally not used.

## Information architecture

Research projects use `status: current` or `status: previous` in `_projects/` front matter. The listing keeps those sections separate, with compact previous-project cards. The [2 November status review](PROJECT_STATUS_AUDIT_2026-11-02.md) records evidence for all 12 entries: four current and eight previous. FSCI and the original 4TU-AMI initiative have moved to previous. For historical FASTMath, MALI and LDRD entries, the label describes an earlier research contribution rather than closure of the wider programme or software.

The homepage gallery is maintained in `_data/research_gallery.yml`. Eight slides mix four research topics, three software packages (FROSch, Trilinos, and NGSolve), and one group photo. FEDDLib remains a text-only Software entry. The supplied group photos and historical COMinDS/EuroTUG photos are displayed at the owner’s request. The official TU Delft source restriction applies only to individual profile portraits. Research figures and official software logos retain their documented source/license credits.

Research figures are unchanged downloads from Cumaru et al. (arXiv:2610.16359v1, Fig. 12a), Kevopoulos et al. (arXiv:2608.09460v1, Fig. 2), Visser et al. (published PACMANN article, DOI 10.1016/j.cma.2025.118723, Fig. 1), and Howard et al. (arXiv:2406.19662v2, Fig. 1). Captions credit the source figures, and the data records exact download URLs and available licence information. The first three are CC BY 4.0. PACMANN uses the published figure and its published licence, rather than inferring a reuse licence from the arXiv version. The Howard figure retains the unresolved rights finding documented in `docs/IMAGE_RIGHTS_AUDIT.md`. The original personal-site figures are not used.

Every gallery slide has a short descriptive paragraph in its `description` field. A compact footer combines the icon-only previous/next and Play/Pause buttons, the slide counter and the section links. Controls retain accessible names, hover tooltips and keyboard operation; touch devices keep 44-pixel button targets. Gallery rotation starts automatically every six seconds, pauses on hover, keyboard focus and hidden browser tabs, and stops after manual navigation. Previous/next and Play/Pause controls work with the keyboard. Autoplay also starts with reduced motion enabled; slide changes are instant, without animation. Without JavaScript, the first figure and all research/project/software links remain available. On phones, the gallery follows the introduction, with research highlights immediately after it.

The primary navigation is intentionally concise: **Group, Research, Publications, Talks, Teaching, Blog, and Opportunities**. Projects and Software are secondary research destinations linked from Research. Teaching has its own section because courses, thesis supervision, and student learning are central group activities. Positions, visits, internships, collaboration, and contact guidance are grouped under Opportunities. News remains surfaced from Home with a link to the complete News page.

## Branding update

The website uses the exact SCaLA vector geometry converted from the supplied rendered logo PDF. The logo is recoloured to the TU Delft palette: cyan `#00A6D6` for the primary mark and dark blue `#0C2340` for the contour. Royal blue `#0076C2` remains the accessible link/theme colour. The favicon is a crop of the same exact vector network mark.

The inner-page header uses the native al-folio header with only its text brand replaced by the SCaLA SVG; the homepage retains its existing hero branding. Navigation, mobile controls, search, and theme switching remain upstream. The new personal portrait is pending an owner-supplied file or URL.

### Colour consistency

Brand colours remain TU Delft cyan (`#00a6d6`), blue (`#0076c2`) and navy (`#0c2340`). Text links, homepage accents, gallery controls and decorative link icons share the same theme-aware accent: `#0068ac` in light mode and `#51c5ea` in dark mode. The darker light-mode link colour maintains a 5.39:1 contrast ratio against the pale homepage panels (`#f0f6fa`); the dark-mode accent has 7.42:1 contrast against the dark panels (`#172a35`). Unused original software diagrams use the same brand colours and neutral surfaces. Official software logos retain their own colours, and the FEDDLib application image retains its original colour mapping. Published research images keep their original palettes and legends because they depict different quantities; they are not recoloured to imply a common numerical scale. Publication status colours retain their distinct meanings across the homepage and publication list.

### Blog

`/blog/` is a compact story listing linked from the main navigation and homepage News section. The original COMinDS 2024 and EuroTUG 2023 stories were migrated from the personal website, preserving their historical dates, named author and substantive content. Images are local copies under `assets/img/blog/`, with responsive sizing and descriptive alternative text. Post source URLs are retained in front matter. The stale announcement of a future EuroTUG 2024 was phrased as a historical announcement. Each post links back to the blog listing. Story titles and descriptions are included in the custom search index; Jekyll generates the year/category/tag archives and feed.

Add new dated Markdown files under `_posts/` with `layout: post`, `published: true`, a title, date, description, author and local thumbnail. The default for posts is `published: false` so the existing starter demo posts remain hidden. Blog navigation uses order 5.5, between Teaching and Opportunities. Short announcements remain in `_news/`; longer reports belong in `_posts/`.

Individual profile portraits must come from an official TU Delft website, following the owner’s clarified November 28, 2026 instruction. Event photographs and supplied group photos are outside that restriction. Alexander’s supplied cropped portrait is an explicitly requested exception. This source restriction does not apply to licensed research figures or official software logos. When an applicable image license is documented, show a short linked license name beside the existing credit, without adding a separate block. See `docs/IMAGE_REUSE_CHECKLIST.md`.

Pages can opt into a compact breadcrumb above their title with `parent_title` and `parent_url` in front matter. The course catalogue uses Teaching → Courses, replacing the standalone body link. Other pages retain their existing headers.

Active group cards separate the name and role, muted affiliation, project title, and optional notes. A flex-wrapped link row sits at the bottom behind a subtle divider. The text column has a 156-pixel minimum height to align with the 104 × 156 portrait or initials block, and expands naturally for longer content or enlarged text. Cards in each row stretch to the same height. Repeated notes already contained in the project title are omitted from the card. Alumni retain their separate compact cards.

Full member profiles, academic account links, professional background and their editorial sources are documented in [Member profiles](MEMBER_PROFILES.md).

The shared page hierarchy, breadcrumbs and section menus are described in [Site navigation](NAVIGATION.md).

The latest end-to-end review and remaining editorial items are recorded in [the November 28 audit](AUDIT_2026-11-28.md).

Content gaps, the 63-file download migration, additional member verification and remaining permission evidence are tracked in [the 1 November completion report](OPEN_POINTS_2026-11-01.md).

## Homepage freshness, 1 November 2026

At that stage, the homepage gallery contained four research and four software slides; the current inventory is described above. The historical COMinDS/EuroTUG photographs remain in their blog stories. “Latest from SCaLA” groups the newest published blog post, general news and one featured talk in a single section. The blog item uses its description, date and local URL, without a duplicate homepage image. It requires no separate homepage entry when a new post is added. News records can set `related_post` to the story URL so the current featured story is not duplicated in the homepage news list. Complete blog, news and talk lists remain linked.

## Layout refinement, 1 November 2026

Page titles use a responsive size and consistent spacing. Direct article paragraphs and lists are limited to 74 characters per line, with comfortable line spacing; card grids and tables retain their available width. Research and Software use the shared `.scala-topic-grid`, with two columns on larger screens and one below 768 pixels. Section IDs and existing links are retained.

Cards share softer corners and aligned final links. Blog cards keep their story links aligned even when titles vary in length. Homepage blog, news and talks share a single unboxed section, with the existing automatic content selection unchanged. The hero title is slightly smaller and the gallery aligns with the top of the introduction.

On phones, active-member photos and initial placeholders are 88 by 132 pixels, beside their text. Desktop listing photos are 104 by 156 pixels; profile-page photos retain their own sizing. Member cards keep their grid layout independently of the general card flex layout.

## Homepage simplification, 1 November 2026

The homepage has three main visual bands: introduction/gallery, Latest from SCaLA, and research highlights. Latest uses three equal columns on desktop and one column on phones. Its category labels are subordinate to the single section heading. Research highlights retain bibliography-derived statuses in compact unboxed entries. The full research introduction is retained; repeated gallery destination links and the duplicate blog image are removed, and collaboration links sit in a small closing row rather than a large panel. Existing gallery captions, credits, controls and autoplay are retained.

## Unified page headers, 2 November 2026

Page titles and local navigation share one header. Short titles and their menus sit alongside each other on larger screens; long titles and small screens cause the menu to wrap as a whole. Descriptions follow when they add context. Top-level menu pages omit redundant Home/current-page breadcrumbs, while detail pages retain their hierarchy. Group category links moved from the body into this header, with shorter student labels and no generic introduction or duplicate automatic outline. All category links remain visible. See [navigation](NAVIGATION.md) for implementation and regression checks.

## Consistent headers, 2 November 2026

The unified header now comes from one component, `_includes/scala_page_header.liquid`, used by pages, blog posts and archives. Section menus and bibliography search share the same controls container; title sizes, alignment, gaps and mobile wrapping no longer depend on page-specific header modifiers. Course context and blog publication metadata use one compact metadata style. Breadcrumbs depend on an actual parent relationship rather than `nav` visibility, so independent pages such as Contact do not acquire an extra row. Generic front-matter descriptions remain in SEO metadata; the homepage introduction is unchanged.

## Persistent submenu, 2 November 2026

A single context submenu now stays below the primary navigation while scrolling on every page except the homepage. Group categories, Research/Teaching/Blog sections, and bibliography year shortcuts occupy this shared bar. Section links are no longer repeated beside page titles. The bar stays one line high on phones with horizontal scrolling; category highlighting and anchor offsets account for both visible bars. Profiles retain their local content outline separately from links back to Group categories. See [navigation](NAVIGATION.md) for behaviour and implementation.

## Teaching overview, 2 November 2026

The overview uses two open sections instead of equal-height cards: the latest academic year’s courses, with course codes and teaching periods, followed by current student projects, with student names and thesis levels. Each section uses compact two-column rows on desktop and a single column on phones. Course titles retain their official Study Guide destinations; project titles retain their member-page project anchors. Catalogue and student links sit alongside section headings, and a small enquiry row links to opportunities.

## Visual consistency follow-up, 2 November 2026

Profile section headings share the main article hierarchy, with smaller project subtitles. Card titles and Teaching overview section headings use a consistent medium weight. Nested profile and blog prose follows the existing 74-character reading measure while image rows, tables and cards retain their layout widths. Teaching and bibliography disclosures share caret styling, heading scale and readable metadata colours. Keyboard focus uses the active theme's link colour. The agreed compact headers, right-aligned desktop submenus, submenu-free homepage, aligned gallery, portrait sizes, category separation, publication action/status row and collapsible archives are retained.

Verification for this follow-up: 18 representative pages in both themes at 320, 390, 768, 1100 and 1440px; no overflow or automated accessibility findings. The current 174-page build has no broken local destinations or fragments. Navigation, 50 member profiles, Teaching, site controls/search, gallery, expandable bibliography years and Blog regressions pass. Development and root-URL production builds pass.

Gallery destination links and source/licence credits share one row, aligned left and right, with wrapping on narrow screens. The image area uses the saved space so the desktop panel retains its alignment with the introduction.

Page-heading review: the shared title rule uses a 1.8–2.25rem responsive size, regular (400) weight, 1.2 line height and balanced wrapping for long titles. Main section headings remain 1.4–1.8rem at medium (500) weight; smaller component headings intentionally retain their compact scales. The homepage hero typography is separate and unchanged. Redundant older page-title sizing rules were removed.

## Research section, 2 November 2026

Research presents three illustrated themes using readable method schematics for DD and operator learning, and a licensed arterial-wall simulation for Applications. Figures link to their full-size assets; theme links connect methods to publications, member projects, current collaborations and software. Projects retain the reviewed current/previous split, with two-column current cards and a compact previous-project list. Project detail pages use shared descriptions, context labels, programme/period metadata and return links. “Previous research contribution” remains distinct from a programme's closure. Existing people links are explicit where named in current project descriptions. Software retains all four gallery anchors and uses existing official logos where available, with a plain heading for FEDDLib; no new image-reuse permission is asserted. The wound-care description was reorganised into concise paragraphs without claiming clinical deployment or validated treatment outcomes.

Research-section verification: all 15 overview/detail routes pass accessibility checks in both themes and responsive checks at 320, 390, 768, 1100 and 1440px. Current/previous counts remain 4/8; the three historical-contribution labels and all four software anchors are preserved. Navigation/gallery regressions, the full local-link scan, formatting, and development/root-URL production builds pass.

## Featured vacancies

The structure-preserving finite element PhD announcement is stored in `_news/2026-11-28-structure-preserving-phd.md`. `_data/openings.yml` holds the shared application URL, deadline and starting date, checked against the official TU Delft vacancy on 28 November 2026. The collaboration details follow Alexander's supplied announcement. Opportunities shows a short featured listing and links to the full news item; the normal news collection also makes it available on the homepage.

The featured Opportunities card is omitted when the site is rebuilt after the closing date; this is build-time behaviour, not a browser-side timer. The dated news article remains in the archive. Update the shared opening record if the official deadline changes.

The homepage displays the latest eligible news summary, with headline sizing matched to the adjacent blog/talk summaries. Older items remain available on the News page.

On 28 November 2026, Alexander confirmed that Thai Ha Bui, Ezra Cerpac and Thijs Terwiel had finished their theses. Their group records are now alumni and their thesis projects are archived. The previous scheduled-defense text for Thijs was removed; no exact completion date or new affiliation was inferred.

## Editorial style

Use American English and the Oxford comma in site-authored prose. Preserve official course, publication, thesis, organization, and program names, as well as URLs and identifiers.

On November 28, 2026, Alexander requested removal of the “Learning to solve equations, from local networks to hybrid solvers” post. Its related news announcement and Research-page link were removed as well. The homepage automatically features the newest remaining blog post. The local-network schematic remains in the research gallery.

Three source-checked 2026 event reports were added on November 28: the Lorentz Center SciML/geoscience workshop, SIAM PP26, and the ELLIS Delft symposium. See [event sources and date conventions](BLOG_EVENT_SOURCES_2026-11-28.md). Each has an original vector event cover; the ELLIS report is the newest homepage story.

### Searching and filtering the blog

The Blog listing has a compact local search with category, tag, and year filters. Search covers each published post’s title, description, author, full text, readable tag labels, categories, and year; matching ignores case and accents, and every search word must match. All selected filters combine. Tags on cards filter in place; the result count, empty state, and Clear filters button reflect the current selection. The URL stores `q`, `category`, `tag`, and `year`, so filtered views can be shared and restored when returning from a post.

Equivalent topic tags are mapped in `_data/blog_tag_aliases.yml`: historical `sciml` and `scientific-machine-learning` posts share one filter, while their existing archive URLs are preserved. Filter choices and card search text come directly from published posts, with no separate index or third-party service. Only the Blog page opts into `blog_filters: true` and loads `assets/js/scala-blog.js`. Without JavaScript, all posts remain visible and tags navigate to the regular archive pages. Native links also retain modified-click behavior for opening archives in another tab. Run `node test/scala-blog-filters.cjs` against the local preview to check combinations, full-text/accent matching, empty/reset states, URLs, Back, keyboard controls, enlarged text, and the no-JavaScript fallback.

The small Honours projects archive opens by default (`show_completed_projects: true`) so Coen Visser’s PACMANN project is visible immediately. Honours cards include co-supervision, including Bianca Giovanardi for Coen. Longer thesis archives retain their collapsed defaults.

## Page structure conventions

Keep related-page navigation outside the final content section, with a visible separator and a descriptive navigation label. Research and research-project pages share `scala-related-links`; a general closing paragraph must not read as part of the last initiative or project block. Year archive breadcrumbs use the year as their current-page label. Publication and talk entry titles are level-three headings beneath the year headings, styled to retain the compact bibliography typography. Keep one main page heading and maintain the heading hierarchy when adding sections.

Every published blog post should have exactly one preview image via its `thumbnail` field. Reuse the existing original vector event-cover style when no suitable approved photograph is available. Keep preview images at a consistent 16:9 display ratio and retain documented source/credit/license information.

Blog cards use the same circular right-arrow icon as homepage stories, positioned at the top right of the text area beside the date/category row. Each arrow links to its post and has an explicit accessible name; the old visible “Read the story” footer is removed.

## Cross-linking related content

Use existing member and project IDs to connect related pages. On the Teaching overview, student names link to profiles and project titles link to project pages when available. Project pages link back through the student name; member-profile project headings link to the matching teaching project. Avoid duplicate links labeled “Project details” when the heading already provides that route.

Teaching instructor/supervisor metadata uses `linked_member_names.liquid` to link known group members while retaining the source spelling and punctuation. It accepts plain text only, recognizes existing publication-name aliases and explicit `link_names` aliases, and leaves people without profiles as text. Named group members in news and bibliography author rows should also link to their profiles. Do not infer new affiliations or create empty profiles simply to add a link.

## Project summary style

Public project summaries describe the research topic, aims, and relevant applications in one or two concise sentences. Omit supervision-process details such as starting test cases, literature phases, prototypes, and plans to refine the research question. Keep meaningful scientific methods and scope, preserve uncertainty about tentative directions, and retain source/provenance notes in the data rather than showing them as public project descriptions.

## Group photo placement

On the Group page, the two group photos are stacked in a right-hand column beside Faculty and Postdocs on desktop. Other member categories retain the full-width responsive card grid. On narrower screens the photos follow Faculty. The visible “Group photos” heading/link is omitted; the labeled aside retains the `group-photos` anchor and both full-size image links.

## Research theme organization

Keep the Research overview’s three themes as Scalable solvers, Scientific machine learning, and Applications. The final theme emphasizes application areas and collaborations, rather than introducing another methods category. Its existing anchor is retained for compatibility with earlier links.

The [application coverage inventory](APPLICATION_COVERAGE.md) records the supporting published papers behind the compact public list. Include an application area once it has at least two distinct published bibliography entries, as requested by Alexander.

## Publications by research topic and application

The Research headings and specific topic/application links open dedicated topic pages under `/research/topics/`. Topic assignments live in `_data/publication_topics.yml`, using stable bibliography keys. Overlap is intentional: one paper may connect several topics. Assignments are based on titles/abstracts and documented research scope; no visitor-side keyword heuristic decides membership. Review these assignments when adding or revising publications so all related papers remain discoverable. The short application overview still requires at least two published papers per area; topic lists also include relevant accepted/submitted work with the normal status badges.

Research topics have thin Markdown pages in `_pages/research/topics/`; FROSch uses `_pages/software/frosch.md`. All use the shared `publication_topic.liquid` include. It filters the main bibliography by exact keys, preserving its order, authors, abstracts, DOI links, and citation information. All matching years open initially on a topic page; text search stays within that topic. The main Publications and Talks archives keep their latest-year default. Topic pages belong to Research, use its submenu and breadcrumbs, and present their bibliography under a Related publications heading with its own search. FROSch belongs under Software. Topic lists render completely without JavaScript and provide routes back to All publications and the Research overview. Previous `/publications/topics/<id>/` URLs redirect to the new destinations and are excluded from the sitemap. `test/scala-publication-topics.cjs` checks exact membership and the navigation/search/no-JS behavior.

The Research overview links Physics-informed learning rather than the one-paper Adaptive sampling subset. The broader list includes PINNs, physics-aware neural PDE models, and related hybrid learning methods. The narrower page is retained for existing links, with `research_overview: false` in the topic data. Do not pad narrow topic lists with unrelated papers to increase their count.

Research presents Domain decomposition as the methodological topic. FROSch is presented on Software, where its Related publications link opens the dedicated `/software/frosch/` page and its publication list. That list links back to the FROSch software entry. The broad domain-decomposition list spans classical and learning-based methods; relevant software papers may also belong to it. FROSch’s topic data uses `research_overview: false` and a Software return link.

The Research section is ordered **Research directions → Software → Research projects**, in both its sticky submenu and the related navigation on project detail pages. `/research/` displays the heading Research directions while the top-level menu remains Research; `/projects/` displays Research projects. Existing URLs are preserved.

FBPINNs and FBKANs are presented as methods under domain-decomposed learning, with links to the FBPINNs Python implementation and FBKANs examples in Neuromancer. They are not software cards. The homepage gallery links to the methods/publications page; Software retains a compact related-research link and the old `#finite-basis-networks` fragment.

Software cards distinguish involvement using the `involvement` field in `_data/research_software.yml`. Following Alexander’s clarification, FROSch has major development contributions; FEDDLib has contributions, with most development at the University of Cologne; Trilinos involves software development and community activity; NGSolve is used in research and teaching and has smaller contributions. Work with deal.II includes collaboration with Thomas Wick. These labels describe contributions rather than ownership or exclusive maintenance. The homepage gallery descriptions use the same distinctions; deal.II is listed on Software without adding another gallery slide.

The methodological topic links cover domain decomposition, preconditioning, multiscale methods, nonlinear solvers, parallel computing, physics-informed learning, neural operators, surrogate modeling, hybrid iterative solvers, domain-decomposed learning, training/optimization, and inverse problems/model discovery. Each displayed topic has at least two published bibliography entries; relevant accepted and submitted work remains included. Parent-direction lists include the papers assigned to their subtopics. Keep individual projects and software packages in their respective sections rather than placing them in the methodological topic row.

Each of the 22 publication-topic pages has a one- or two-sentence introduction in its Markdown body, grounded in the assigned publications. The first sentence also supplies its metadata description. Keep these introductions concise so the bibliography remains near the top; maintain the domain-decomposed-learning implementation links separately. Topic introductions do not change publication assignments or promote one-paper topics onto Research.

Topic introductions use `research_topic_intro.liquid` to place a compact figure to the right of the text on desktop and below it on phones. Topic data selects a visual key from `_data/research_topic_visuals.yml`; existing figure definitions are reused from Research/gallery data where possible. Figure frames are 280 pixels wide and 140 pixels high on desktop, with contained images and compact source/license credits. Full-size originals remain linked. See the [image reuse checklist](IMAGE_REUSE_CHECKLIST.md) for the additional unchanged publication assets.

Broad methodology figures are original SVG schematics designed for card-size legibility: overlapping local subproblems plus a global coarse correction, and a learned map between input and solution fields. Training/optimization uses a loss-landscape schematic; physics-informed learning uses the licensed PACMANN figure. Detailed paper figures remain where they illustrate the specific topic. Original artwork credits link the SVG and a separate method/reference where available; licenses are shown only when documented, rather than inferred from a reference paper.

### Co-author websites

Bibliography authors link to group profiles when available, otherwise to verified external websites in `_data/coauthors.yml`. Registry keys are lowercase, transliterated surnames; first-name variants match exactly. Add a separate record for different people sharing a surname, and leave uncertain identities unlinked. The same links appear in expanded author lists. Rendering is shared through `_includes/bibliography_author.liquid`.

## Student projects and publications

Curated student-project/publication links are maintained in `_data/student_publications.yml`. See [the relationship documentation](STUDENT_PUBLICATIONS.md) for the rendering points, evidence standard, and regression check. The same document records the funding guidance and official NA seminar link.
