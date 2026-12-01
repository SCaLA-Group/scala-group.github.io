# Public-content confidentiality review — November 29, 2026

Reviewed the webpage sources, shared member/project data, audit documentation, image metadata, and the downloadable PDF collection. The standard for this pass is conservative: partner-sensitive methods, data, results, and plans should not be published merely because they appeared in a private discussion or were copied from an older website.

## Update: owner-authorized restoration

After reviewing the exact list of six projects and twelve PDFs, Alexander explicitly authorized all twelve interim reports and presentations for publication on November 29, 2026. Their original bytes and links have been restored. Their exact paths and SHA-256 hashes are recorded in [the approved-download manifest](APPROVED_DOWNLOADS.json). The public-content guard allows these approved versions while continuing to reject other interim/draft PDFs or changes to the approved files.

The earlier withholding and remote-history concern for these twelve files is superseded by this explicit publication instruction. No history removal is proposed for them on the basis of that earlier precaution. The earlier scan results below remain historical evidence; private review files and unrelated private discussion details remain excluded.

## Earlier precautionary changes (superseded for the twelve approved PDFs)

- Withheld 12 interim reports/presentations from website downloads and the current repository tree. They are preserved in the Git-ignored, build-excluded `.private-audit/` directory for local review. Their links were removed rather than redirected to another copy. Public project proposals, publication links, and institutional thesis records remain available.
- Removed technical specifics that depended only on private discussions from the affected member/project descriptions. These now use broad project-area information or the public project proposal. The archived ASML project uses its public proposal's scope and an appropriate public-facing title; no unreleased defense methods or results are described.
- Removed private discussion filenames from data and documentation. Documentation is also part of a public GitHub repository even when excluded from Jekyll output. Public publisher/institutional source URLs remain.
- Removed location-bearing EXIF metadata from one event photograph. Its image dimensions and decoded pixels are unchanged; the original is preserved privately. Updated the image-inventory hash accordingly.
- Added `bin/check-public-content.py` and a CI workflow. The check rejects tracked local review files, unapproved interim/draft PDFs in public assets, private discussion-file references in public content sources, and several recognizable credential formats. It reports filenames and issue categories without printing matched sensitive text.

## Checks and limits

The PDF text/metadata scan covered **109 files and 3,371 pages** before withholding. One legacy interim document contains a confidentiality notice with an embargo that has already elapsed; this was not represented as an active confidentiality restriction. Generic mathematical uses of “restricted” were not treated as confidentiality labels. The 22 PDF annotations encountered were movie annotations, not review comments; no embedded document attachments were reported by the scan.

The 12 withheld interim documents have no verified current partner-release record in the evidence available here. Their withholding is precautionary, not a finding that all twelve contain confidential information. Detailed review evidence and the original files are kept outside the publishable tree. Of these reviewed source documents, 97 PDFs remain available; absence of a text marker is not proof of clearance under an undisclosed NDA, nor does text extraction inspect every piece of rasterized content.

Public grant/project descriptions, published papers, public proposals, owner-supplied broad project information, and institutional thesis records remain legitimate sources for the website. Private assessments, unpublished benchmarks, data-access arrangements, experiment plans, and internal correspondence are not sources for public technical claims. Unknown contractual obligations still need checking with the relevant rights holder before withheld material is reintroduced.

## Repository history and deployment

The repository is public. A live GitHub check confirmed that at least one older interim download exists on the already-pushed feature branch, even though it is absent from the default branch at the checked path. Removing a file locally or excluding it from Jekyll does not erase earlier Git commits, cached copies, or another deployed branch.

This pass prepares the local source and preview for safer publication. **No remote deletion, push, deployment, or history rewrite was performed.** If earlier copies need removal, the public branch/deployment and repository history must be handled separately; this report does not claim that historical exposure has been erased.

Run the source guard with:

```bash
python3 bin/check-public-content.py
```

This guard is a regression check for known publication hazards, not automatic NDA clearance.
