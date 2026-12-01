# Student projects and related publications

`_data/student_publications.yml` is the curated, shared mapping between teaching-project IDs and bibliography keys. Reviewed on December 1, 2026, against the existing thesis/project records and the linked author/publisher records. Initial coverage: thirteen student-project/publication pairs.

Each relation matches the student author, research scope, and supervision. The interface says **Related publications** rather than asserting that every paper is solely derived from a thesis. Later unrelated publications by the same author are not assigned automatically; in particular, Corné Verburg’s crop-modeling work is not linked to his earlier medical-imaging thesis. The two records without existing group profiles remain teaching-project records; no group membership is inferred.

Project detail pages link to the main publication entry; the entry links back with a compact **Thesis project** or **Honours project** button. Archived project cards show a compact Publication link in the existing metadata row. Member profiles with a matching teaching-project member ID also list the paper under Selected publications. Article labels reuse `_data/profile_publications.yml`; publication metadata and statuses remain in `_bibliography/papers.bib`.

Add new relations explicitly after checking the project and paper. Keep bibliography keys and teaching-project IDs unchanged. Run `test/scala-student-publications.cjs` against the local preview to verify both directions, archive links, and the absence of an unrelated-author inference.

The Opportunities page states that funded in-person internships and master’s thesis projects are generally not offered; funded opportunities are advertised as vacancies. Remote supervision and hosting visiting students with external funding (for example, an Erasmus+ traineeship grant) may be considered. Prospective students are asked for their degree program, relevant background, preferred dates, and interests, with these opportunities depending on a suitable project and available supervision.

The Research page’s Research community section links to the official [TU Delft Numerical Analysis seminar](https://www.tudelft.nl/en/eemcs/the-faculty/departments/applied-mathematics/numerical-analysis/events/seminars-in-numerical-analysis) for seminar announcements and its mailing list. No dates are copied into an independently maintained calendar.
