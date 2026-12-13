# Listing build companion · lessons 36–37

This is an additive runnable extraction, not a replacement download or live API integration. Node.js 22+ runs the preview without installation. From **this directory**, run `node preview.mjs` and open the printed `/services.html` address. The OS selects an unused loopback port; stop with Ctrl+C. The lesson's Python server also works if launched here, but its fixed port is not needed. Do not open the page with `file:`.

## L36 · Build from the original parts

The original supplies a section, stylesheet additions and four modules, but no complete page to insert them into. `services.html` is a newly assembled minimal host for that section; `listing.css` and all four listing modules retain the original code. This is not a recovered earlier business-site snapshot. It deliberately leaves your existing site untouched.

Prerequisite: L35 validated a different shape including prices. Here both fixture and request pass through **this** `validateServices`: `{services:[{id,name,summary}]}`, nonblank strings, distinct IDs after trimming, empty arrays accepted. Do not import the L35 price validator or the integrated catalogue category schema into this page.

1. Start without edits. `service-config.js` has `mode: "fixture", endpoint: ""`. Expect Garden care and Home cleaning, **Showing 2 simulated services for testing.**, and the visible **Simulated service data — test fixture** label. Network has module/page requests but **no fetch of service data**. Fixture mode returns the imported object.
2. Exercise: predict then change only `service-fixture.js` to export `{ services: [] }`. Reload. Expect no cards, **No services are available right now.**, and the simulated label still visible. Restore both sample entries. Their exact worked contents remain in the original Service listing files handout and Git.
3. Exercise: set config to `mode: "api", endpoint: "./missing-services.json"`. Reload. Expect local HTTP 404, **Services couldn’t be loaded. Please try again.**, visible **Try again**, no cards and no simulated label. Retry repeats the same missing request and remains an error. It must not silently display samples. Restore fixture/empty endpoint after the check.
4. Optional local success: select `mode: "api", endpoint: "./practice-services.json"`. Expect **1 services available.** and **Site review (local JSON)**. This named file is new synthetic input for the HTTP path, **not the unspecified supplied API**. Record that source separately; the code's simulated label is only for fixture mode. Do not present this response as real availability.
5. Read `loadServices` as the worked solution: clear at request start, get chosen source, validate the whole result, render using `textContent`, choose populated/empty/error status. Blank endpoint, unknown mode, malformed JSON or invalid fields follow the error path. This L36 teaching step intentionally clears the list; L37's subsequent exercise repairs a **different page** to retain last good content. Do not pretend both algorithms already have the same behavior.

For real integration you still need the supplied API's actual documented endpoint, response mapping and browser-origin permission. No endpoint or credential has been supplied here. Never put a private token in this browser config or use `no-cors` as a substitute for readable data. Live availability remains unverified.

## L37 · Reuse the existing review instead of inventing another fixture

From repository root run `node project/server.mjs examples`. Open the printed origin plus `/api-retention/starter.html?fixtures=1`. The supplied download calls this file `services-review.html`; the repository companion already splits it into **starter.html** and **solution.html**. It defaults to fixtures even without a query. `?fixtures=1` remains fine; `?http=1` instead fetches its included `services.json` locally. The original no-query `/api/services` was a placeholder, not a discovered API. No changes to those existing files are needed.

Use a fresh reload for each before/after comparison and copy the original `listing-review.txt` worksheet to your own notes. Leave observed fields blank until you have watched the page.

| Step | Starter prediction | Worked solution expectation |
| --- | --- | --- |
| Initial load | Site setup / Content review, labelled test data | Same |
| Slow, during 2.5-second wait | Cards vanish | Cards stay with Updating services… |
| Slow, settled | Service consultation replaces list | Same replacement, without blank waiting state |
| Reload, Malformed (`name:null`) | Empty heading can render | Reject entire replacement, keep original cards |
| Reload, Failed (simulated 503) | Empty list despite retention wording | Keep original cards; explain failure; allow retry |
| Healthy, then Failed without reload | Healthy replaces, next failure clears | Keep **Service consultation**, not original samples |

Exercise: remove only the standalone early `list.replaceChildren()` in starter; keep the fragment replacement inside renderer. After `response.json()` add `if (!isServiceList(data.services)) throw new Error("Invalid services");`. Compare `solution.html`. Keep the button's temporary disabled state and distinct error wording. These fixtures construct in-memory Responses; even simulated 503 is **not** a network server incident. Record pending and settled states, not just the final screenshot. Existing valid tests are not rerun by this new companion batch.

## Focused local checks

From here: `node --test check.test.mjs` (no dependencies). It checks the new L36 extraction and HTTP setup, not a live API or L37 browser acceptance. For keyboard/status-announcement and real service verification use the original worksheet; no screen-reader or public-release result is supplied.
