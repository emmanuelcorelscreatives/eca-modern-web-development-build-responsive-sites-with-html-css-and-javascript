# Cedar & Stone maintainer handover

**Status:** local course reference, no public release or production owner. The course project maintainer reviews source changes and test results; a learner who deploys a separate copy must name their own hosting and recovery approvers and keep their release record separately.

| Change | Files and checks |
| --- | --- |
| Page copy or navigation | `site/index.html`, `site/services.html`, `site/about.html`, `site/contact.html`. Keep the same nav order and update `aria-current` on the matching page. Check target paths and headings. |
| Service records | `site/data/services.json`. Keep a unique stable `id`, nonempty `name` and `summary`, and one of the categories accepted by `site/js/catalogue.mjs`. For a new service, review the static overview, homepage shortcuts, enquiry choices and validation together. |
| Presentation or keyboard menu | `site/assets/styles.css`, `site/assets/garden.svg`, `site/js/site.mjs`. Check narrow and wide layouts, keyboard focus and the no-JS fallback. Keep the illustration description appropriate to the page. |
| Estimator | `site/js/quote.mjs`. Update rule documentation and add boundary checks before changing the rate. |
| Preferences and catalogue | `site/js/catalogue.mjs`, `site/js/services.mjs`. Check corrupt and blocked storage, last-known-good retention and retry; keep preference data separate from the enquiry. |
| Enquiry | `site/contact.html`, `site/js/enquiry.mjs`. Use synthetic details and verify no submission. Adding a real service is outside this reference; client-side validation would not replace server-side validation. |

No confidential settings are needed. Only the category, sorting and spacing preference are saved locally; restart with the same origin if you need to observe the same stored preference. Browser downloads for test setup are not served as part of the site. The service catalogue is an example file, not availability data. Before presenting a portfolio, record real accessibility and browser observations and describe any gaps. Headless automation is not an accessibility sign-off.

## Local recovery rehearsal

1. Start from a clean learner working tree. Identify a previously **tested** revision of the static tree, record its commit and the reasons it is known good. A prior commit with no `project/site/` cannot serve as a site rollback.
2. Inspect both versions without rewriting branch history. From the repository root, `git log --oneline -- project/site` lists candidate revisions. Assign the verified commit to `GOOD_REV` in a POSIX shell. Confirm `git ls-tree "$GOOD_REV" project/site` shows the saved tree. Export only that tree to a fresh private directory with `git archive "$GOOD_REV:project/site" | tar -x -C "$REHEARSAL_DIR"` after setting `REHEARSAL_DIR` to that empty directory.
3. Preview the snapshot locally (e.g. `python3 -m http.server 0 --bind 127.0.0.1 --directory "$REHEARSAL_DIR"`) and use the printed port. Stop the preview after checking. Verify the same links, cards, quote and enquiry behavior expected for that revision. Test saved preferences across reload on the rehearsal origin, not across different ephemeral ports. Keep dated notes of the revision and actions checked.
4. If correcting a learner branch, use a reviewed new commit (for example, a revert of the identified regression) and rerun the current checks. Do not rewrite history or move a release tag. A separately deployed copy needs its own approval, versioned artifact and public URL retest; none is configured here. A successful rehearsal is not proof of a public recovery.
