# Cedar & Stone: runnable course project

This is the integrated reference for the eight stages of Modern Web Development. It is a fictional garden-care site. No backend, real bookings, customer data, keys, external assets or production configuration are required. The existing lesson handouts remain the source for each standalone task; some use different fictional businesses and rules.

## Run it

Use Node.js 22 or later. From `project/`:

```sh
npm start
```

Open the address printed by the server. It binds only to `127.0.0.1` on a free port selected by the OS. Stop it with Ctrl+C. Use that same address when comparing saved preferences before and after reload: storage is scoped to the host **and port**, so a server restart usually creates a different origin. Opening the HTML via `file:` is not a substitute for HTTP when running modules and fetch. Preview, unit checks and quote examples need no npm dependencies installed.

Use the Services page to filter by Care (two results), sort by Name and select Compact. Reload and verify the settings. Enter 4 hours and Rush: the total is **$199.00 USD**. On Enquire, submit blank to see four specific errors and focus on Name; then enter a made-up name, `learner@example.test`, a service and a summary of at least 10 characters. The page must say **“Enquiry checked locally. Nothing was sent or saved.”** It never submits the form to a server.

## Build and check by stage

| Stage | Where to work | What to check |
| --- | --- | --- |
| 1 · Semantic HTML | [`site/`](site/) and [lesson 7 example](examples/README.md#lesson-7--meaningful-navigation) | Four pages; links describe their destination; content and navigation with styles off. |
| 2 · Responsive CSS | [`styles.css`](site/assets/styles.css) and [overflow lab](examples/README.md#lesson-13--narrow-overflow) | 320px and wide layouts; long words wrap; no horizontal page scroll. |
| 3 · Accessible interactions | [`contact.html`](site/contact.html), [`enquiry.mjs`](site/js/enquiry.mjs), [`site.mjs`](site/js/site.mjs) | Skip link, narrow-menu keyboard controls, associated help and errors, focus on first invalid control. |
| 4 · JavaScript | [`quote.mjs`](site/js/quote.mjs) and [boundary lab](examples/README.md#lessons-24-and-25--quote-rules-and-boundaries) | Integer cents, 4-hour boundary, invalid inputs without a price; the standalone unit-count lab uses a different price contract. |
| 5 · DOM and persistence | [`services.mjs`](site/js/services.mjs), [`catalogue.mjs`](site/js/catalogue.mjs) | Filter, sort and spacing; corrupt storage recovers even on reload; denied storage still works per page. |
| 6 · Fetch and validation | [`services.json`](site/data/services.json), [response lab](examples/README.md#lesson-37--retain-the-last-good-list) | Distinguish HTTP failure, invalid JSON, wrong shape and empty success; retain good results during failed updates; cancel and retry. The local JSON is synthetic, not a live API. |
| 7 · Quality and release | [`tests/`](tests/), [link lab](examples/README.md#lesson-43--verify-the-destination-and-status) | Run automated checks, measure local asset size, then do manual keyboard, zoom and accessibility checks. Keep deployment observations separate. |
| 8 · Portfolio handover | [Handover](HANDOVER.md), [focus lab](examples/README.md#lesson-46--repair-a-visible-focus-regression) | Reproduce and fix a regression; have another person run the enquiry and preference checks and follow the recovery instructions. |

## Run repeatable checks

```sh
npm test
npm run demo:quote
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install --only-shell chromium firefox
npm run test:browser
npm run test:browser -- firefox
```

Only the browser tests need Playwright, locally pinned by the lockfile. Browser downloads require internet. Set `PLAYWRIGHT_BROWSERS_PATH` to a private folder (export it for both install and test) to keep the browser binaries isolated; on PowerShell use `$env:PLAYWRIGHT_BROWSERS_PATH = "$PWD/.playwright-browsers"`. A working browser and its platform libraries are required. The browser runner uses fresh contexts and its own ephemeral loopback servers, then closes them. It does not need a manually running preview server. `npm test` runs price, catalogue, storage and local HTTP assertions plus the repaired lesson 25 cases. See [examples](examples/README.md) for the intentionally failing starter run.

Tests exercise actual local HTTP and controlled browser responses, not a live service. Before calling a learner release ready, record device/browser and zoom, verify keyboard and assistive-technology behavior manually, compare measured asset/timing results on the same setup, and separately check the URL and version if you deploy. There is no build step for the reference: the deployable static tree is `site/` only, not this project or its tests.
