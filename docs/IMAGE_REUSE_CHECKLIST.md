# Image source policy and remaining evidence

Alexander clarified on November 28, 2026 that the official TU Delft source restriction applies only to individual profile portraits. It does not apply to event photographs or the supplied group photos. Their removal was based on an overly broad interpretation and has been reversed. Licensed research figures and official software logos also remain.

## Applied changes

- Removed the Politecnico di Milano, Google Scholar, and ResearchGate portraits. These member cards and profiles use the existing initials fallback.
- Restored Alexander’s supplied cropped portrait at his explicit request on November 28, 2026. This is an owner-requested exception to the official TU Delft source restriction. No public license is claimed.
- Arturo’s portrait retains the previous cropped version at Alexander’s request. It is served through the TU Delft website’s image proxy (`t.e7096c671.entry.domains`), with the original hosted on `filelist.tudelft.nl`. The other retained portraits originate from TU Delft’s official file server.
- Restored the supplied group photos in the homepage gallery, Group page, and group-photo blog post, including its preview and original-image links.
- Restored the COMinDS and EuroTUG event photographs and preview thumbnails at the owner’s request.
- Removed the build exclusions for those event and group photographs. Individual portraits from non-TU Delft sources remain excluded, with Alexander’s supplied portrait as the explicitly requested exception.

The portrait-source restriction records the owner’s selection policy; it is not a claim of a blanket reuse license. Photographer/rightsholder permissions for the retained institutional portraits remain unverified. Historical findings are in [the image-rights audit](IMAGE_RIGHTS_AUDIT.md). Licensed scientific figures retain their existing attribution and license links; software logos retain their documented identification/linking basis. No messages have been sent to rights holders.

## License display

For every image with a documented applicable license, display its short license name as a link beside the existing source/credit. Keep it in the existing caption or metadata row, allow wrapping on narrow screens, and avoid extra panels, badges, or a separate paragraph. Preserve any attribution required by the license. Apply this wherever the image is reused, including homepage slides and research pages.

Record the asset-specific license and evidence in its data/source notes. Do not infer an image license from a software repository’s code license or from publication on a TU Delft website. Where no image license has been established, do not invent one. The current scientific figures show linked CC BY 4.0 credits; no public image license has been established for the retained portraits, event/group photos, or software logos.

## Local copies of approved portraits

The six approved external portraits are now served as unchanged local files in `assets/img/people/`. Each person’s `photo_source` in `_data/people.yml` retains the exact source URL. Arturo’s file is the same previously approved crop through the TU Delft image proxy; its decoded origin remains `filelist.tudelft.nl`. This improves loading reliability without changing portrait selection, cropping, or license claims. Alexander’s supplied portrait remains the explicit owner-requested exception. No public reuse license was established for these portraits.
