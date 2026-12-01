# Website image-rights audit — 25 October 2026

For the current clearance findings and complete file inventory, see the [November 29 image-rights review](IMAGE_RIGHTS_REVIEW_2026-11-29.md). Earlier selections and permissions discussions below are historical provenance.

Current selection policy: the official TU Delft source restriction applies only to individual profile portraits, with Alexander’s supplied portrait as an explicit exception. Following his clarification, event photographs and supplied group photos are restored. See [the current checklist](IMAGE_REUSE_CHECKLIST.md). Research figures and official software logos are retained.

## Scope and conclusion

Inventoried the generated website, rather than every unused starter asset: three gallery figures, ten portraits, and three branding assets (wordmark, favicon and social preview). Two gallery figures have a verified public reuse licence. The FBKAN figure and ten portraits do not have a fully documented reuse basis in the evidence checked. “Unverified” does not mean that use is necessarily prohibited; it means this audit cannot establish permission.

The owner confirmed that no specific reuse permission had been requested for the research figures and was unsure about portrait permissions. No permission is inferred from coauthorship, an existing profile page, a successful image download, or the repository’s MIT software licence. No displayed images were changed during this audit.

This checks images displayed by the webpages, favicon and social metadata. It does not individually clear figures inside linked/downloadable PDF theses, project descriptions or slides. Unused starter images excluded from the build are outside the displayed-image inventory.

## Gallery figures

| File and source                                                                                                                                                                                        | Verified basis                                                                                                                                                                                                                                                           | Result                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assets/img/research/multiscale-heterogeneity.png` — Cumaru, Hajibeygi, Vuik and Heinlein, Figure 12(a), [arXiv:2610.16359v1](https://arxiv.org/html/2610.16359v1#S5.F12)                              | The [submission’s licence link](https://arxiv.org/abs/2610.16359v1) points to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). No separate restriction is stated in this figure’s caption.                                                                     | Reuse permitted under that licence. Current caption links the authors/source and the licence.                                                                                                                                                     |
| `assets/img/research/cardiac-virtual-cohorts.png` — Kevopoulos, Moscoloni, Alheit, Beeche, Chirinos, Heinlein and Peirlinck, Figure 2, [arXiv:2608.09460v1](https://arxiv.org/html/2608.09460v1#S2.F2) | The [submission’s licence link](https://arxiv.org/abs/2608.09460v1) points to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). No separate restriction is stated in this figure’s caption.                                                                     | Reuse permitted under that licence. Current caption links the authors/source and the licence.                                                                                                                                                     |
| `assets/img/research/fbkan-architecture.png` — Howard, Jacob, Helfert, Heinlein and Stinis, Figure 1, [arXiv:2406.19662v2](https://arxiv.org/html/2406.19662v2#S0.F1)                                  | [The submission](https://arxiv.org/abs/2406.19662v2) uses the [arXiv non-exclusive distribution licence](https://arxiv.org/licenses/nonexclusive-distrib/1.0/license.html). That grants distribution rights to arXiv; it is not a public Creative Commons reuse licence. | Reuse not established by the public licence. Author-retained rights may cover this use, but the applicable author/publisher rights agreement was not available to verify. Linking to the paper remains the alternative to reproducing the figure. |

CC BY 4.0 permits redistribution with appropriate credit, a licence link, and an indication of modifications if made. The current credit lines contain author attribution, source links and licence links. The local PNGs were checked against their original download URLs; the source-hash check is recorded below. No copyrighted figure was redrawn or modified as a workaround.

The FBKAN acknowledgments identify pykan as the tool used for the KAN diagrams. A software licence for a plotting tool does not itself license the resulting assembled figure. The paper’s linked Neuromancer directory contains tutorial notebooks; no separately licensed copy of the exact graphical abstract was established there. [Springer Nature’s retained-rights guidance](https://www.springernature.com/us/policies/editorial-policies/third-party-permissions) points authors to their specific publishing agreement; it does not establish the rights under this particular agreement.

## Portraits — all ten displayed images

The nine external portraits are embedded with remote `<img src>` URLs; they are not simply ordinary text links to profile pages. Source response headers did not provide an explicit image-reuse licence for the eight retrievable images. One source returned HTTP 403. The website data and checked source pages do not establish photographer permission. That absence is not proof that permission does not exist.

| Person                            | Actual image source                                                                                                                                                                                                                                                                                                            | Finding                                                                                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Giacomo Bottacini                 | [Source image](https://phd-dads.polimi.it/wp-content/uploads/2025/07/Screenshot-2025-07-01-at-22.57.42-800x800.png) (phd-dads.polimi.it)                                                                                                                                                                                       | No verified reuse licence or permission record.                                                                                         |
| Filipe Antônio Cumaru Silva Alves | [Source image](https://filelist.tudelft.nl/_processed_/4/8/csm_cumaru_f_de4f165110.webp) (filelist.tudelft.nl)                                                                                                                                                                                                                 | No verified reuse licence or permission record.                                                                                         |
| Arturo De Marinis                 | [Source image](<https://t.e7096c671.entry.domains/HtIwcAiXRsOMWdbORTxL5PkdVpQ=/501x726:1211x1436/451x451/filters:strip_exif()/https%3A%2F%2Ffilelist.tudelft.nl%2FLR%2FOrganisatie%2FAfdelingen%2FDepartment_Space_Engineering%2FA_SM%2FImg%2FArturo%2520de%2520Marinis.jpeg%3Fhash%3D774bb26baa>) (t.e7096c671.entry.domains) | No verified reuse licence or permission record.                                                                                         |
| Alexander Heinlein                | Owner-supplied portrait                                                                                                                                                                                                                                                                                                        | Requested by the person pictured; photographer’s rights not documented.                                                                 |
| Yuhuang Meng                      | [Source image](https://filelist.tudelft.nl/_processed_/d/6/csm_Meng_Yuhuang_f96b1f07ef.webp) (filelist.tudelft.nl)                                                                                                                                                                                                             | No verified reuse licence or permission record.                                                                                         |
| Shreyas Prashanth                 | [Source image](https://filelist.tudelft.nl/_processed_/5/6/csm_kkjzs6_4261a99015.webp) (filelist.tudelft.nl)                                                                                                                                                                                                                   | No verified reuse licence or permission record.                                                                                         |
| Amirreza (Pouyan) Sadat Madani    | [Source image](https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=CaodVroAAAAJ&citpid=2) (scholar.googleusercontent.com)                                                                                                                                                                                | No verified reuse licence or permission record.                                                                                         |
| Ksenia Slepova                    | [Source image](https://filelist.tudelft.nl/_processed_/7/3/csm_wl16nq_31763815f4.webp) (filelist.tudelft.nl)                                                                                                                                                                                                                   | No verified reuse licence or permission record.                                                                                         |
| Sahir Sujahudeen                  | [Source image](https://i1.rgstatic.net/ii/profile.image/11431282098077104-1777588262089_Q512/Sahir-Sujahudeen.jpg) (i1.rgstatic.net)                                                                                                                                                                                           | No verified reuse licence or permission record. Source retrieval returned HTTP 403; this is not evidence of permission or infringement. |
| Corné Verburg                     | [Source image](https://filelist.tudelft.nl/_processed_/e/1/csm_verburg_c_62e9588aa4.jpg) (filelist.tudelft.nl)                                                                                                                                                                                                                 | No verified reuse licence or permission record.                                                                                         |

For Alexander’s supplied original and the resized website copy, the checked metadata did not identify a usable copyright/photographer permission statement. Being pictured in the photograph is distinct from owning its copyright. For the other portraits, permission concerning the person pictured is also not documented in this repository.

[TU Delft’s Copyright Information Point](https://www.tudelft.nl/en/library/support/copyright) distinguishes copyright/reuse permission from portrait rights and explains that publishing an image online is not evidence of an open licence. A practical alternative while rights remain unverified is the existing initials placeholder plus a link to the person’s official profile.

## Branding

| Asset                        | Provenance                                                                                      | Finding                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `assets/img/scala-logo.svg`  | Converted from the SCaLA logo supplied for this site; original TikZ source in `docs/branding/`. | Owner-supplied group branding. No third-party stock image identified. Independent ownership/assignment documents were not supplied. |
| `assets/img/scala-mark.svg`  | Network mark from the same SCaLA logo.                                                          | Same provenance and qualification as the wordmark.                                                                                  |
| `assets/img/scala-share.png` | Social preview generated from the supplied SCaLA branding.                                      | Same provenance and qualification; no third-party photograph used.                                                                  |

The MIT licence in the repository belongs to the al-folio software and is not treated as a blanket licence for paper figures or portraits.

## Recommended disposition

- Keep the Cumaru and CAN-FLOW figures with their source and CC BY credits.
- Replace or withhold the FBKAN graphical abstract unless an applicable author-retained right, public figure licence or rights-holder permission can be documented. Retain the paper link.
- Use initials for portraits whose reuse rights remain unverified, or replace them with images having a documented reuse basis. Do not infer reuse permission merely by switching between a copied file and a remote image URL.
- Retain the owner-supplied SCaLA branding; preserve its provenance.

These recommendations were recorded without changing the live preview. No messages or permission requests were sent to authors, photographers or institutions.

## File integrity evidence

All three files match the exact arXiv image download recorded in `_data/research_gallery.yml`. SHA-256 checksums:

- `multiscale-heterogeneity.png`: `8f4f4a81560841cc64480debcd23434e6a3f5c1e40e02400ec097e68e2dbf1d3`
- `cardiac-virtual-cohorts.png`: `963b524164fecce035bee06b56453c1c97782b83d977dc11f4d8350ecdb9e9f1`
- `fbkan-architecture.png`: `0173ba4a0a4f135bad4a1e45c60185301b7f7025be867ff217b905226a809285`

## Software gallery addition

`assets/img/research/software-overview.svg` is an original graphic created for this website. It uses plain-text package names (FROSch, FEDDLib, Trilinos and NGSolve) and original geometric illustrations; it incorporates no third-party logo, screenshot or paper figure. Package descriptions were checked against the [FROSch website](https://shylu-frosch.github.io/), [FEDDLib repository](https://github.com/FEDDLib/FEDDLib), [Trilinos website](https://trilinos.github.io/) and [NGSolve documentation](https://ngsolve.org/). This addition does not change the findings for the existing research figures or portraits.

## Gallery expansion

The expanded gallery alternates four research topics with four dedicated software slides. `software-frosch.svg`, `software-feddlib.svg`, `software-trilinos.svg` and `software-ngsolve.svg` are original schematics created for this site, without copied logos, screenshots or numerical results. The earlier `software-overview.svg` is no longer displayed.

The added `pacmann-adaptive-points.jpg` is the unchanged published Figure 1 from Visser, Heinlein and Giovanardi, [PACMANN](https://doi.org/10.1016/j.cma.2025.118723). The [published version in the TU Delft repository](https://repository.tudelft.nl/file/File_e999b476-53be-4215-bcf8-752739b31312?preview=1) explicitly states CC BY 4.0. The image was downloaded from [Elsevier's figure CDN](https://ars.els-cdn.com/content/image/1-s2.0-S0045782525009958-gr1_lrg.jpg), with no cropping or redrawing. The figure caption describes the method's gradient-ascent schematic and gives no separate third-party credit. The gallery credits all three authors and links the paper and licence. The arXiv version's non-exclusive distribution licence was not used as the reuse basis.

Published PACMANN figure SHA-256: `193c7ecd5e2e5fe99c6dd9b3f770c69e02382f851db5bc6e3bd8f93074951a7f`.

## Conference and blog photo candidates

Three slide candidates are prepared in `_data/gallery_photo_candidates.yml`, with the original image URLs, descriptive captions, dimensions and links back to the corresponding blog stories. These entries are not loaded by the homepage. Visually inspected candidates:

- COMinDS 2024 group photo, 1181 × 786 pixels.
- COMinDS 2024 poster-session photo, 1181 × 786 pixels.
- EuroTUG 2023 group photo, 1716 × 1094 pixels.

Sources: [COMinDS workshop story](https://searhein.github.io/blog/2024/cominds-workshop-2024/) and [EuroTUG meeting story](https://searhein.github.io/blog/2023/eurotug2023/). The source posts do not provide an explicit photographer credit or public reuse licence for these photographs. The inspected JPEG/XMP metadata did not establish an artist, rights holder or reuse licence. Existing publication on the personal blog is recorded as provenance, without treating it as proof of reuse permission. Photographer identification has been requested from Alexander; his earlier uncertainty about portrait permissions is not treated as approval for these separate event photos.

Once a reuse basis is established, add the chosen candidates to `_data/research_gallery.yml` with the correct credit. Prefer the COMinDS poster discussion and EuroTUG group photo initially, spaced among research and software slides, rather than several consecutive photos from the same event. Keep dates in the captions so historical events remain clearly identified.

## Blog migration and owner-requested photo reuse

Alexander subsequently requested integrating the blog and stated: “I think we are allowed to use the photos”. The two original stories and their nine photographs are now copied into the site. This supersedes the earlier decision to leave those images as undisplayed candidates. The COMinDS poster-session image and EuroTUG group photograph also appear in the homepage gallery, linked to the migrated stories. Photographer and licence fields remain unconfirmed; no Creative Commons licence or named photographer is claimed. This records the owner's reuse request and belief accurately, without turning it into a verified permission statement.

The eight COMinDS images retain their source filenames under `assets/img/blog/2024-cominds/`; the EuroTUG group photo is under `assets/img/blog/2023-eurotug/`. They were copied unchanged from the personal website, without cropping or redrawing. Original source URLs and reuse provenance are recorded in post/gallery front matter. No permission requests were sent to anyone.

## Official software visuals

At Alexander's request, the four original software schematics in the gallery have been replaced by unchanged assets from the official project sites. The old schematics remain as unused local assets. Logos retain their original colours and aspect ratios, are displayed on a white field with surrounding space, and link directly to the relevant project homepage. The separate call to action still leads to the local software section. The logos identify the referenced software rather than representing SCaLA branding or endorsement.

| Local asset                              | Source                                                                                          | Notes                                                                                                                                                                                                                                                     |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assets/img/software/frosch-logo.png`    | [FROSch official asset](https://shylu-frosch.github.io/images/FROSch_logo.png)                  | Official logo, copied unchanged; no public Creative Commons licence claimed.                                                                                                                                                                              |
| `assets/img/software/feddlib-artery.jpg` | [FEDDLib official asset](https://feddlib.github.io/assets/img/artery_fsci_realistic_square.jpg) | Application image from the official project homepage, copied unchanged. Exact underlying publication and public image licence are unconfirmed; no paper licence is inferred.                                                                              |
| `assets/img/software/trilinos-logo.png`  | [Trilinos official asset](https://trilinos.github.io/images/Trilinos_Logo_RGB_Stacked_Navy.png) | Official logo, copied unchanged. The LF Projects trademark policy expressly permits an official logo as a link to the project homepage; the image links there and the caption identifies LF Projects. This is not treated as a general copyright licence. |
| `assets/img/software/ngsolve-logo.png`   | [NGSolve official asset](https://ngsolve.org/_static/logo1.png)                                 | Official logo, copied unchanged; no public Creative Commons licence claimed.                                                                                                                                                                              |

Policy checked: [LF Projects trademark policy](https://lfprojects.org/policies/trademark-policy/), especially the permission for official project logos used as links to project homepages. The FROSch website repository contains an MIT licence, but its existence alone is not used to assert a separate trademark permission. No photographer/author permission requests were sent and no broad reuse licence is asserted for the other project assets.

Downloaded file SHA-256 checksums:

- `frosch-logo.png`: `8cccef25c32d5811b554c5770c71018f0eafe4132d819568c638d7ea39b03725`.
- `feddlib-artery.jpg`: `f303095edb7264f91a11fdb6142f6817d3ebdd78c31402e0cd2392ae77acd697`.
- `trilinos-logo.png`: `8197d9bfd94af66f2400af1822a69cd5b668025cbbecc6aba6139c05794e5588`.
- `ngsolve-logo.png`: `dad99c8dd8e2a4f0e9d627b80da63d675d8b74346fb1287c99bdd38e9484a868`.

## Update, 1 November 2026

The unverified FBKAN graphical abstract has been replaced in the gallery by an original SCaLA SVG schematic, also used in the new research spotlight. The old raster is excluded from generated output. Remaining portrait/event-photo/FEDDLib evidence gaps are itemised in [Image reuse checklist](IMAGE_REUSE_CHECKLIST.md); no permissions are inferred or requests sent.

## Research overview illustrations — November 28, 2026

The Research overview now uses three original vector schematics created for this website: `scalable-solvers-illustration.svg`, `scientific-machine-learning-illustration.svg`, and `multiphysics-illustration.svg`, all under `assets/img/research/`. They depict spatial domain decomposition and a coarse grid, an illustrative solution field with local-model boundaries and sample points, and a conceptual fluid–solid vessel model. No third-party figure, photograph, or logo was incorporated into these assets.

The solution surface comes from an analytic function and uses a normalized Viridis scalar scale; it is not a learned model output or a reported experiment. The blue/cyan regions in the other two schematics are categorical geometry, not quantitative color scales. Captions and SVG descriptions identify the figures as illustrations. No numerical performance or physiological result is implied.

The Research overview stores these visuals directly in `_data/research_themes.yml`, independently of the homepage gallery. Existing published figures, their attribution/license records, and the homepage gallery remain unchanged. Older assets are retained because some are still used there.

## Art-directed research images — November 28, 2026

Following the request for more attractive imagery, the Research overview now uses three AI-generated concept illustrations created with the built-in image-generation tool: `scalable-solvers-editorial-v2.jpg`, `scientific-machine-learning-editorial-v2.jpg`, and `multiphysics-editorial-v2.jpg`. This supersedes the preceding vector-schematic selection for the Research overview. The older schematics are retained as unused alternatives. No existing publication figure or photograph was supplied as an image-generation reference.

All three website captions state “AI-generated concept illustration.” Their geometric meshes, flow lines, and colors are visual interpretations, not solver outputs, verified physical fields, or calibrated numerical scales. The final prompts, creation mode, and asset paths are recorded in [RESEARCH_IMAGE_PROMPTS.md](RESEARCH_IMAGE_PROMPTS.md). The homepage gallery and its existing attribution records are unchanged.

## Publication-based Research overview — November 28, 2026

The Research overview now uses unchanged publication figures, replacing the AI-generated editorial images. The preceding generated images and original schematics are retained as unused alternatives. All three current figure captions link the source and CC BY 4.0 license; the images open separately at their original resolution. No scientific labels, values, legends, colors, or geometry were redrawn or removed. The homepage gallery remains unchanged.

- **Scalable solvers:** `coarse-space-interface-cumaru-fig2a.svg`, copied unchanged from [Cumaru, Hajibeygi, Vuik, and Heinlein, Figure 2(a)](https://arxiv.org/html/2610.16359v1#S3.F2). Original asset: <https://arxiv.org/html/2610.16359v1/interface-entities-2d.svg>. The submission states CC BY 4.0; Figure 2 has no separate third-party restriction. This panel shows the two-dimensional interface entities used in coarse-space construction.
- **Scientific machine learning:** the existing, unchanged `pacmann-adaptive-points.jpg`, [Visser, Heinlein, and Giovanardi, Figure 1](https://doi.org/10.1016/j.cma.2025.118723). The previously recorded published-version CC BY 4.0 evidence applies. This schematic shows residual-gradient ascent for sample placement.
- **Multiphysics:** `arterial-wall-balzani-fig3.png`, [Balzani, Heinlein, Klawonn, Rheinbach, and Schröder, Figure 3](https://link.springer.com/article/10.1007/s00466-023-02321-y/figures/3). Original asset: <https://media.springernature.com/full/springer-static/image/art%3A10.1007%2Fs00466-023-02321-y/MediaObjects/466_2023_2321_Fig3_HTML.png>. The article's Rights and permissions section states CC BY 4.0 for the article and images unless separately credited; Figure 3 has no separate restriction. Figure 2, which explicitly credits Wiley, was not selected. The displayed result is the von Mises wall stress for the anisotropic model at peak inflow, with the original kPa color scale intact.

The solvers and PACMANN figures are schematics; the arterial-wall figure is an actual simulation result and is described accordingly. Original publication color conventions are preserved. The desktop visual column is 240 pixels wide and images have a maximum height of 140 pixels, allowing the text to determine the row height in normal use.

## FEDDLib homepage feature removed — November 28, 2026

At Alexander's request, the FEDDLib slide and arterial-simulation image have been removed from the homepage gallery. FEDDLib remains a text-only software entry and is mentioned where relevant to research and member profiles. The previous permission uncertainty for the arterial image is retained as historical provenance; removing the feature does not establish a reuse license.

## FBPINNs and FBKANs homepage replacement — November 28, 2026

The rejected `local-networks-schematic.svg` is no longer referenced by the homepage gallery. Its replacement is **Figure 3**, rather than the graphical abstract, from Howard, Jacob, Helfert, Heinlein, and Stinis, [Finite basis Kolmogorov-Arnold networks: Domain decomposition for data-driven and physics-informed problems](https://doi.org/10.1007/s10444-026-10376-7), published November 5, 2026. The figure shows overlapping subdomains and a partition-of-unity function, illustrating the localization mechanism shared by FBPINNs and FBKANs.

The published article explicitly licenses its text and images under CC BY 4.0 unless separately credited; Figure 3 has no separate third-party credit. This newly verified published-version license supersedes the earlier uncertainty about the preprint's non-exclusive arXiv license, but the graphical abstract is still not displayed. The gallery credits the authors, Figure 3, the DOI, and CC BY 4.0.

`assets/img/research/finite-basis-overlap-window-functions.jpeg` is the original embedded JPEG extracted unchanged from PDF page 8 (image object 181, 1382 × 574 pixels). It was visually checked against the published page. No axes, values, colors, or scientific content were redrawn or cropped. SHA-256: `f64f5e3539582fcaf86243280bda1792a3be9a2afd20cc2437f09d799d1e408f`. The homepage names both methods and links to a joint Software entry with separate code and paper links.

## User-supplied group photographs — November 28, 2026

Alexander supplied `DSC00887-20261123.jpeg` and `DSC00897-20261123.jpeg` and explicitly requested integration into the website. The unchanged source files have been moved from the repository root to `assets/img/group/originals/`. Web copies in `assets/img/group/` are scaled to a maximum dimension of 1600 pixels and JPEG-compressed; no people, colors, or scene details have been retouched. The wider Aula photo appears in the homepage gallery, linking to a compact two-photo section after the member list. Both images link to their full-size originals.

The photographer and any separate license or consent documentation were not provided. User-supplied publication instructions are recorded here, without claiming a Creative Commons license or independently verified ownership. No names were inferred from the photographs. Captions use the month in the supplied filenames rather than asserting an independently verified capture date.

## Research overview visual refresh — November 28, 2026

The overview now uses the more colorful heterogeneous coefficient field from Cumaru et al., Figure 12(a), instead of the small interface-mesh diagram, and Howard et al., Figure 3, instead of the monochrome PACMANN contour schematic. Both assets and their CC BY 4.0 provenance were already recorded above for the homepage gallery. Balzani et al., Figure 3, remains the multiphysics example. The publication assets are unchanged, including their original color scales and labels.

All three figures use a consistent white frame, a short explanatory caption, source/license attribution, and a full-size image link with a magnifying-glass cue. The desktop visual column is 300 pixels wide with a 156-pixel image frame; the mobile frame stays within the available width. This supersedes the earlier overview image choices and sizing described above. No generated illustrations are introduced.

## Group photo blog post — November 28, 2026

Alexander supplied a third photo, `DSC00882-20261123.jpeg`, and requested a blog post with it and the two previously supplied photos. Its unchanged original is now in `assets/img/group/originals/`; the 1600 × 1095 web copy is `assets/img/group/scala-group-tu-delft-2026-11-23.jpg`. It was scaled and compressed without cropping or retouching. The November 23 post date follows the supplied filenames.

The post uses the new photo as its main image and lists the two existing photos from `_data/group_photos.yml` below it, preserving all three full-size links. The portrait-oriented photo is contained rather than cropped. The new Photos tag supports discovery through the existing blog filters, and the homepage automatically features the new latest story. No photographer credit or public reuse license has been invented; the source is the owner-supplied material and explicit request.
