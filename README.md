# Modern Web Development: Build Responsive Sites with HTML, CSS and JavaScript

Emmanuel Corels Academy

Learn HTML, CSS and JavaScript with the goal of developing a business website from its first page to a portfolio-ready release. The eight stages introduce responsive pages, accessible interactions, validated forms, a quote estimator, saved preferences, service listings, quality checks and handover. **The saved lessons use several distinct practice businesses and applications—not one continuously runnable shared app.** Apply each technique to your own project only after checking its real filenames, rules, data shape and prerequisites. The companions below make those distinctions explicit while supporting the course's integrated-project goal. Basic computer skills are enough to begin; no prior coding is required. Independent project practice is additional to the 18 hours of planned video instruction. Public release and recovery require their own verified hosting setup; local examples do not establish them.

## Using these materials

**Start with the lesson-companion route below**, then follow the numbered lesson pages in the curriculum for objectives and original downloads. Each companion identifies the editable starter, worked solution or expectations, and any reconstructed missing prerequisite. Original downloads remain unchanged. Follow modules in order, but do not copy another lesson's brand, storage key, pricing rule or hosting configuration into your project merely because it comes next.

1. For lessons 1–12, open the [early setup guide](modules/02/early-lab/README.md). Start with the orientation and request trace, then open the named HTML files in your browser and edit a separate practice copy. Node is optional for those plain pages; the local-file failure in lesson 5 specifically needs `file:` rather than HTTP.
2. When a companion requires HTTP or terminal calculations, use **Node.js 22+**, open a terminal in the directory named in the table, and run its stated command. Preview servers print an unused loopback address; use that address rather than a port from the recording. Stop with Ctrl+C. For persistence checks keep the same running server: changing the port changes the storage origin. Basic local routes need no package installation or cloud account. Browser automation has separate cached-tool prerequisites in its own guide; it is not required to open the first page.
3. Read the companion's input and expected result before editing. Keep your actual observations separate from expectations, retain intentional failing starter results, and compare the repaired version under the same conditions. A passing local check is not manual accessibility, delivery or deployment acceptance.

### Faithful lesson-companion route and setup index

Paths and commands are relative to this repository. Run commands **inside the listed directory**, not at the repository root, unless stated otherwise. A row spanning several lessons is a navigation group, not a declaration that its exercises share one application.

| Lessons | Companion / working directory | First usable route and important distinction |
| --- | --- | --- |
| 1–12 | [Early foundations](modules/02/early-lab/README.md) · `modules/02/early-lab/` | Open the guide's named HTML files directly; optional `node preview.mjs` opens the L6 home. Northstar Cycles, Harbor examples, Coastline Repairs, Northline/Northstar Studio and Cedar Lane are separate exercises. L6 is the four-page **unstyled Cedar & Stone** snapshot; L12 is a three-page **Cedar Lane** layout reference with transfer instructions, not an overwrite of L6. |
| 13–19 | [Accessible interaction](modules/04/access-lab/README.md) · `modules/04/access-lab/` | Open L14–17's named HTML directly, or `node preview.mjs` for the new L18 assembly at `/18-enquiry/index.html`. L18 extends actual L12 Cedar Lane pages with a native disclosure and native form checks. L13 overflow and L19 scripted-error review reuse existing separate examples via the guide. Static feedback previews are not live submissions. |
| 20–23 | [Fundamentals](modules/05/fundamentals-lab/README.md) · `modules/05/fundamentals-lab/` | `npm start` prints the HTTP preview for L22–23; L20–21 also have independent Console/Node callers. No install needed. These lessons have distinct pricing examples; the L23 debugger case is not L22's extracted calculation. |
| 24–25 | [Two quote exercises](modules/05/quote-lab/README.md) · `modules/05/quote-lab/` | In `24-hourly/`, run `node try-quote.mjs`. L24 uses hours 1–8 and cents, returning a result object. L25 uses service units 1–100, a threshold at 10, a numeric total and thrown RangeError; follow the guide's existing starter/final and new threshold-only intermediate, whose invalid-input tests intentionally still fail. |
| 26–31 | [DOM and saved choices](modules/06/dom-lab/README.md) · `modules/06/dom-lab/` | `node preview.mjs`, then choose the lesson on the index. Keep the exact per-lesson storage schema and same origin; L28 fallback does not rewrite invalid storage, while L31's repair has a different key/schema and assumptions. |
| 32–35 | [Response states](modules/07/response-lab/README.md) · `modules/07/response-lab/` | `node preview.mjs`, then choose a lesson. The guide supplies state-specific arguments and inputs. Sample data and response shapes differ by lesson; simulated failures are not an external outage. |
| 36–37 | [Listing build and review](modules/07/listing-lab/README.md) · `modules/07/listing-lab/` | `node preview.mjs`, open `/services.html` for L36's labelled fixture. L37 uses the existing separate retention starter/solution through the guide's examples-server route; its fixture responses are not the unspecified supplied API. |
| 38 | [Calculation and enquiry check](modules/08/check-lab/README.md) · `modules/08/check-lab/` | `npm run start` prints its local services page; `npm run test:unit` checks the page-count rule. This **website-design** app returns a local POST acknowledgement with no storage/email, unlike Cedar & Stone's no-send form. |
| 39–40 | [Quality comparisons](modules/08/quality-lab/README.md) · `modules/08/quality-lab/` | `node preview.mjs`, then follow the guide's label/help and layout-shift comparisons. These are labelled practice fixtures, not recovered original page captures, Lighthouse reports or human accessibility sign-off. |
| 41–43 | [Release preparation](modules/08/release-lab/README.md) · `modules/08/release-lab/` | `node preview.mjs`, open `/practice-project/` to rehearse prefixed static paths. L41 local artifact preparation, L42 publishing-layout requirements and L43 existing typo exercise have separate instructions. No host operation is performed by preview. |
| 44–49 | [Portfolio and handover](modules/09/capstone-lab/README.md) · `modules/09/capstone-lab/` | `node preview.mjs`, then follow the guide's Riverside editorial comparison, equivalent-browser journey, unchanged Northstar focus exercise, handover and local snapshot rehearsal. The adapted enquiry path and snapshots are labelled local candidates, not past public releases. |

### Keep contracts and external boundaries separate

- **Storage:** L28 uses `business-site:display` with `version/density`; L30 uses `harbor-service-preferences` with `version/category/sort`; L31 uses `business-site.preferences` with `version/cardDensity`. The optional integrated reference uses `cedar-stone.preferences` with `category/sort/spacing` and no version field. Do not migrate, merge or clear unrelated keys to make an exercise appear to pass. The companion describes whether its fallback rewrites storage.
- **Data and forms:** local JSON and in-memory fixtures are test inputs, not proof of supplied live API access. Validators expect their own lesson's fields; L35's price shape, L36's id/name/summary and the integrated category catalogue are not interchangeable. L14 and L17 are static states; L16/L18 teach native constraints and stop before a completed submission; L19 uses browser-only scripted checks; L38 acknowledges a local POST only. No shared backend, inbox or delivery service is provided.
- **Hosting:** L41 demonstrates **Cloudflare Pages Direct Upload**; L42 demonstrates **GitHub Pages branch publishing**; L47 describes a different workflow-based handover; L49 uses a **Netlify** recovery example. They are not successive deployments of one configured application. Keep your actual approved host, publishing layout, artifact/commit and deployment IDs distinct. Local ZIP preparation, prefix preview and snapshot switching do not verify a public release or rollback. Leave account permissions, public addresses, receiving-service and manual checks unverified until actually performed; do not create accounts, incur charges or deploy just to complete the local route.

### Optional integrated reference — not the saved-lesson starter chain

After choosing the lesson-specific route, you may explore the [runnable Cedar & Stone integrated reference](project/README.md) as an additional model of how techniques fit together. With Node22+, from `project/` run `npm start` and use the printed loopback address. Its four-page garden-care site, hourly quote, synthetic catalogue, preference schema and no-send form are one coherent supplemental application. They are **not** all of the lesson originals combined, eight historical stage snapshots, a replacement for the independent exercises, or evidence of a configured deployment. Its own setup/test instructions apply only to that project; do not run its entire suite to complete an unrelated lesson.

Use synthetic data and isolated local copies, not production credentials or systems. Keep manual review and any authorized real hosting evidence alongside the exact version you checked. The curriculum below still links every lesson's objectives and original resources.

## Curriculum

### 1. Opening orientation

- [1. Course Introduction and Landing-Page Video](modules/01/lessons/01-course-introduction-and-landing-page-video/README.md)

### 2. Stage 1: Web foundations and semantic HTML

- [2. Request and response](modules/02/lessons/02-request-and-response/README.md)
- [3. Semantic structure](modules/02/lessons/03-semantic-structure/README.md)
- [4. Links and media](modules/02/lessons/04-links-and-media/README.md)
- [5. Developer tools](modules/02/lessons/05-developer-tools/README.md)
- [6. Guided build: Web foundations and semantic HTML](modules/02/lessons/06-guided-build-web-foundations-and-semantic-html/README.md)
- [7. Challenge and review: Web foundations and semantic HTML](modules/02/lessons/07-challenge-and-review-web-foundations-and-semantic-html/README.md)

### 3. Stage 2: CSS and responsive layout

- [8. Cascade and selectors](modules/03/lessons/08-cascade-and-selectors/README.md)
- [9. Box model](modules/03/lessons/09-box-model/README.md)
- [10. Flexbox and grid](modules/03/lessons/10-flexbox-and-grid/README.md)
- [11. Responsive design](modules/03/lessons/11-responsive-design/README.md)
- [12. Guided build: CSS and responsive layout](modules/03/lessons/12-guided-build-css-and-responsive-layout/README.md)
- [13. Challenge and review: CSS and responsive layout](modules/03/lessons/13-challenge-and-review-css-and-responsive-layout/README.md)

### 4. Stage 3: Accessible interaction and forms

- [14. Labels and instructions](modules/04/lessons/14-labels-and-instructions/README.md)
- [15. Keyboard interaction](modules/04/lessons/15-keyboard-interaction/README.md)
- [16. Form semantics](modules/04/lessons/16-form-semantics/README.md)
- [17. Inclusive feedback](modules/04/lessons/17-inclusive-feedback/README.md)
- [18. Guided build: Accessible interaction and forms](modules/04/lessons/18-guided-build-accessible-interaction-and-forms/README.md)
- [19. Challenge and review: Accessible interaction and forms](modules/04/lessons/19-challenge-and-review-accessible-interaction-and-forms/README.md)

### 5. Stage 4: JavaScript fundamentals

- [20. Values and control flow](modules/05/lessons/20-values-and-control-flow/README.md)
- [21. Arrays and objects](modules/05/lessons/21-arrays-and-objects/README.md)
- [22. Functions and modules](modules/05/lessons/22-functions-and-modules/README.md)
- [23. Debugging](modules/05/lessons/23-debugging/README.md)
- [24. Guided build: JavaScript fundamentals](modules/05/lessons/24-guided-build-javascript-fundamentals/README.md)
- [25. Challenge and review: JavaScript fundamentals](modules/05/lessons/25-challenge-and-review-javascript-fundamentals/README.md)

### 6. Stage 5: DOM and persistent preferences

- [26. Events](modules/06/lessons/26-events/README.md)
- [27. DOM updates](modules/06/lessons/27-dom-updates/README.md)
- [28. State and storage](modules/06/lessons/28-state-and-storage/README.md)
- [29. Validation behavior](modules/06/lessons/29-validation-behavior/README.md)
- [30. Guided build: DOM and persistent preferences](modules/06/lessons/30-guided-build-dom-and-persistent-preferences/README.md)
- [31. Challenge and review: DOM and persistent preferences](modules/06/lessons/31-challenge-and-review-dom-and-persistent-preferences/README.md)

### 7. Stage 6: API-driven content

- [32. Fetch and asynchronous flow](modules/07/lessons/32-fetch-and-asynchronous-flow/README.md)
- [33. Loading and empty states](modules/07/lessons/33-loading-and-empty-states/README.md)
- [34. Failure and cancellation](modules/07/lessons/34-failure-and-cancellation/README.md)
- [35. Data validation](modules/07/lessons/35-data-validation/README.md)
- [36. Guided build: API-driven content](modules/07/lessons/36-guided-build-api-driven-content/README.md)
- [37. Challenge and review: API-driven content](modules/07/lessons/37-challenge-and-review-api-driven-content/README.md)

### 8. Stage 7: Quality and deployment

- [38. Unit and browser checks](modules/08/lessons/38-unit-and-browser-checks/README.md)
- [39. Accessibility review](modules/08/lessons/39-accessibility-review/README.md)
- [40. Performance](modules/08/lessons/40-performance/README.md)
- [41. Hosting and rollback](modules/08/lessons/41-hosting-and-rollback/README.md)
- [42. Guided build: Quality and deployment](modules/08/lessons/42-guided-build-quality-and-deployment/README.md)
- [43. Challenge and review: Quality and deployment](modules/08/lessons/43-challenge-and-review-quality-and-deployment/README.md)

### 9. Stage 8: Portfolio capstone

- [44. Content polish](modules/09/lessons/44-content-polish/README.md)
- [45. Cross-browser validation](modules/09/lessons/45-cross-browser-validation/README.md)
- [46. Regression repair](modules/09/lessons/46-regression-repair/README.md)
- [47. Handover](modules/09/lessons/47-handover/README.md)
- [48. Guided build: Portfolio capstone](modules/09/lessons/48-guided-build-portfolio-capstone/README.md)
- [49. Challenge and review: Portfolio capstone](modules/09/lessons/49-challenge-and-review-portfolio-capstone/README.md)
