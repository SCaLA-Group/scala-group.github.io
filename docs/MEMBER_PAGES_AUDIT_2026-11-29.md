# Member-page audit, November 29, 2026

Scope: all 55 pages under `/people/`, their shared profile/project includes, the member directory, profile metadata, selected-publication links, and linked student-project records. Read all rendered project summaries and reviewed representative settled screenshots for faculty, postdoctoral, doctoral, visiting, student, and alumni pages. The audit preserves the approved portrait selection and does not add photographs from personal websites.

## Corrections

- Reduced initials-only profile placeholders from 160 × 200 px to 72 × 72 px (56 × 56 px on phones), keeping the role and links alongside them. Alumni portraits use a compact 104 × 130 px frame. Current members' actual portrait dimensions remain unchanged.
- Added explicit current roles to profile headers. Alumni headers identify the historical project type, rather than suggesting a current position. Suppressed alumni affiliation fields in both the visible header and Person structured data; historical universities and partners remain in the project context.
- Corrected Shreyas Kalvankar's name capitalization and initials consistently across his profile, member directory, project/student record, and generated metadata. His publication now resolves to the member profile through the existing author-link mechanism.
- Added Shreyas's [personal website](https://obi-wan-shinobi.github.io/) and the group's existing `Kalvankar:2026:SBE` paper to his profile. Replaced the generic thesis summary with a concise description of spectral bias and finite-width neural tangent kernel dynamics, based on the [official TU Delft thesis abstract](https://repository.tudelft.nl/person/Person_5a23903d-5340-4fbf-86d4-41818c0db44d). The shared project record carries the source and review date. No grades or private assessment were added.
- Corrected Tomáš Medřický's department to the Department of Mechanics, Faculty of Civil Engineering, at CTU. Sources: his [Open Mechanics profile](https://openmechanics.fsv.cvut.cz/people/Tomas-Medricky) and the [official CTU department course roster](https://bilakniha.cvut.cz/en/katedra11132.html), which lists him as a tutor.
- Limited the visiting-research page to public research background and announced visit information.
- Updated Alexander's ResearchGate URL to the destination linked by his [official TU Delft profile](https://www.tudelft.nl/ewi/over-de-faculteit/afdelingen/applied-mathematics/people/dr-a-alexander-heinlein).
- Added missing Oxford commas to the profile biographies and shared project descriptions. Original registered thesis/publication titles are preserved.

## Verification

- All 55 member pages load and have a project section; no missing summaries or public “description to be added” placeholders were found.
- All 264 final internal member-page links resolve, including thesis PDFs, related-publication fragments, project details, and navigation anchors.
- All member portraits load. No duplicate IDs, escaped template markup, or invalid profile JSON-LD were found.
- Browser checks cover all 55 pages at 320, 390, 768, and 1440 px in both color themes, plus 200% text at 390 px. Checks include horizontal overflow, fixed-header overlap, and WCAG A/AA accessibility rules. The profile and teaching integration suites also verify links, search inclusion, optional sections, schema, and layout.
- External scan checked 50 distinct destinations before revision: 41 responded successfully; five LinkedIn URLs blocked automated access, three ResearchGate URLs returned 403, and one TU Delft MARE project page timed out. These responses do not establish broken links. Newly added/replaced identity links were checked against the primary pages linked above.
- The local style override is acknowledged in `.al-folio-overrides.yml`. No changes were pushed.

## Follow-up improvements

- Limited the archived ASML project description and displayed title to the public project proposal. The PDF is explicitly labeled as the original proposal. Unreleased technical details are not used.
- Rechecked Elena's MARE project brief using HTTP, HTTPS, public-source lookup, and the original personal-site Markdown. The Markdown only redirects to the same unavailable address and contains no additional brief. Removed the unreliable external document link from the member and teaching records; her existing local project overview and ASML collaboration remain available. The original address is retained as source metadata. The separate constitutive-model course discussion was not substituted for her thesis project.
- Added Ksenia's [official TU Delft research profile](https://research.tudelft.nl/en/persons/k-slepova/), matching the ORCID already recorded on her member page. This provides a public institutional source alongside ORCID.
- Stopped displaying unmaintained institutional email addresses on alumni profiles, matching the group overview's existing treatment of alumni. Historical source data is retained; documented personal websites and research-profile links remain. Current members' contact links are unchanged.

## Remaining source limitations

- Restricted social profiles cannot all be checked automatically. Existing links are retained where their identities are supported by the recorded sources; automated access restrictions alone are not evidence of a broken profile. No messages or email-delivery probes were sent.
- Public project proposals and public thesis records are used instead of unreleased defense material.
- Optional biographies and external profiles remain absent where no verified information is available. Generic filler and guessed identities were not added. Current alumni affiliations are intentionally not maintained.
