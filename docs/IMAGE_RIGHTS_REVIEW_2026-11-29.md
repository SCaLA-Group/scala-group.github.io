# Current image-rights review — November 29, 2026

**Updated after Alexander’s confirmation on November 29, 2026.** Use of the COMinDS workshop photographs, supplied group photographs, TU Delft-sourced portraits, and FROSch and NGSolve logos is now recorded as owner-confirmed for this website. The eight publication-figure files have documented Creative Commons licenses. Owner confirmation is recorded separately from a public license or an independently verified rights-holder statement. Alexander subsequently confirmed the EuroTUG photograph and his supplied portrait as well. All previously flagged webpage photographs and logos now have owner-confirmed use.

This review supersedes historical image selections and counts in [the earlier audit](IMAGE_RIGHTS_AUDIT.md). The [file-level inventory](IMAGE_RIGHTS_INVENTORY_2026-11-29.json) records all 47 referenced files, their pages, sources, SHA-256 hashes, and status. Counts include three downloadable original group photos in addition to the three web copies. CSS has no additional photo/background-image references. Referenced SVG assets contain no embedded raster images. Font Awesome remains an upstream licensed UI dependency.

## Findings

| Material                                      | Files | Finding                                                                                                                                                                                                  |
| --------------------------------------------- | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Published research figures                    |     8 | Documented CC BY 4.0 reuse, with compact author/figure, source, and license links.                                                                                                                       |
| Original research schematics and event covers |    11 | Created for this site without copying third-party pictures or logos. In-project provenance recorded; no borrowed paper license asserted.                                                                 |
| SCaLA logo, favicon, social preview           |     3 | Derived from the owner-supplied branding, with TikZ source retained. No third-party stock artwork identified; this is provenance, not independent confirmation of assignment or employer rights.         |
| Trilinos logo                                 |     1 | Specific official-logo use policy supports identification as a link to the project. The Software-page image was made clickable to satisfy that condition, matching the gallery.                          |
| FROSch and NGSolve logos                      |     2 | Use of both official identification logos confirmed by Alexander on November 29. No public image license inferred from the software licenses.                                                            |
| Individual portraits                          |     7 | Use of the six TU Delft-sourced portraits confirmed by Alexander on November 29. His supplied portrait was subsequently confirmed for reuse on the same date and remains the requested source exception. |
| Workshop photographs                          |     9 | Use of the eight COMinDS photographs confirmed by Alexander on November 29. Use of the EuroTUG photograph was subsequently confirmed by Alexander on the same date.                                      |
| Group photographs                             |     6 | Use of all three supplied photographs and their web variants confirmed by Alexander on November 29. No public license asserted.                                                                          |

Of the 19 distinct photographs originally flagged, **all 19 now have owner-confirmed use**: seven portraits, nine workshop photos, and three group photos. The 22 photo files in the table include three extra group-photo variants. The two previously flagged logos also have owner-confirmed use.

## Verified research-figure licenses

- **Cardiac cohorts:** Kevopoulos et al., Figure 2, [arXiv v1](https://arxiv.org/html/2608.09460v1#S2.F2). The selected submission explicitly links CC BY 4.0, with no separate figure restriction identified.
- **PACMANN:** Visser, Heinlein, and Giovanardi, Figure 1, [published article](https://doi.org/10.1016/j.cma.2025.118723). The publisher's current [Crossref deposit](https://api.crossref.org/works/10.1016/j.cma.2025.118723) identifies the version of record as CC BY 4.0; the previously checked final PDF provides the figure provenance. The text/data-mining licenses in the same deposit are not the image-reuse basis.
- **Finite-basis network overlap:** Howard et al., Figure 3, [published article](https://link.springer.com/article/10.1007/s10444-026-10376-7). Its Rights and permissions section covers article images under CC BY 4.0 except where separately credited. No such exception is recorded for this figure. The retired non-CC arXiv graphical abstract is not used.
- **Arterial-wall stresses:** Balzani et al., Figure 3, [published article](https://link.springer.com/article/10.1007/s00466-023-02321-y). The article/image CC BY 4.0 statement applies; the separately credited Figure 2 is not used.
- **CFD and nonlinear convergence:** Zandbergen et al., Figures 8 and 7, [published article](https://doi.org/10.1016/j.camwa.2025.07.006). The [publisher-deposited version-of-record license](https://api.crossref.org/works/10.1016/j.camwa.2025.07.006) is CC BY 4.0. These are unchanged embedded figures extracted from the previously checked TU Delft final published PDF, not copied from an unrelated source.
- **Epidemiology compartments:** Schmidt et al., Figure 2, [published article in PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12904856/#Fig2). Its image-inclusive CC BY 4.0 notice applies unless separately credited; Figure 2 has no separate restriction identified.
- **Ocean-wave reconstruction:** Ehlers et al., Figure 1, [arXiv v2](https://arxiv.org/html/2305.11913v2#S1.F1). The selected version explicitly links CC BY 4.0; no separate figure restriction identified.

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) requires appropriate attribution, a license link, and indication of changes. The selected scientific image content is unchanged. The page captions preserve source and license attribution; original colors, labels, and legends remain.

## Confirmation record and remaining evidence

Alexander’s November 29 confirmation explicitly covers COMinDS photographs, group photographs, portraits when sourced from the TU Delft website, and FROSch and NGSolve logos. The file inventory records each covered image as `owner-confirmed-use`, with the date and confirmation basis. Exact TU Delft portrait sources remain in `_data/people.yml`; Arturo’s source uses the TU Delft image proxy with a TU Delft-hosted original.

Alexander subsequently confirmed both the EuroTUG photograph and his supplied portrait on the same date. Their inventory entries record those confirmations; the EuroTUG blog metadata also records its confirmation. The supplied portrait remains the approved exception to the TU Delft source restriction. There are no remaining owner-approval questions for the previously flagged webpage photos or logos.

Photographer names and public licenses remain unrecorded for the owner-confirmed photos. Their absence is no longer listed as an open owner-approval question for those images. No CC license or photographer credit is invented.

Checked EXIF Artist/Copyright fields, IPTC byline/credit/source/copyright fields, and full XMP creator/rights/license fields across the 22 photographic files. Sixteen files contained readable XMP packets; none supplied a creator/rights/license statement. Camera, lens, editing-software, or export-date metadata was not treated as ownership proof.

[TU Delft's Copyright Information Point](https://www.tudelft.nl/en/library/support/copyright) distinguishes the copyright owner's reuse permission from rights concerning people depicted. Hosting a photograph on an institutional page, appearing in it, or supplying a copy does not by itself resolve both questions. The useful next evidence is the photographer/rightsholder's identity and traceable authorization for this public group website, plus any applicable conditions concerning people pictured. No additional public license or photographer name was invented. The later owner confirmation is recorded above without attributing it to a photographer or institution.

## Changes made

- Made all Software-page logos link directly to their official project websites; the Trilinos link and ownership tooltip now follow the [LF Projects trademark policy](https://lfprojects.org/policies/trademark-policy/). That policy's logo-link permission is recorded separately from general image copyright licensing.
- Added 18 retired/unused image files to Jekyll's build exclusions. This includes the old unverified FEDDLib arterial image, retired generated drafts, and unused reference figures. Source files remain available locally; public output contains only the 47 referenced image files.
- Preserved the photos and official logos specifically requested by the owner. Their presence is not described as copyright clearance. No permission requests or other messages were sent.

## Interface icon dependency

The [Font Awesome Free 7.2.0 license](https://raw.githubusercontent.com/FortAwesome/Font-Awesome/7.2.0/LICENSE.txt) distinguishes SVG/JS icons (CC BY 4.0), icon fonts (SIL OFL 1.1), and code (MIT). Its supplied attribution comments are intended to remain in normally used upstream files. These terms are separate from the photographic inventory and the three project logos. The site does not claim ownership of third-party brand symbols.

## Scope limits

This is an evidence-based review of website image assets, not a guarantee covering every possible copyright, trademark, portrait, privacy, employment, or contractual issue. The separate illustrations inside linked PDFs, thesis documents, slides, or downloaded course material were not individually cleared here. The repository's starter/software license is not applied to third-party photos, logos, or paper figures.
