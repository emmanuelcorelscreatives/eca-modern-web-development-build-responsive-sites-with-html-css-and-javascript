# Calculation and enquiry checks · lesson 38

This is the original **website-design** example assembled into real files, not Cedar & Stone's garden-hour estimator or its no-send enquiry. Preserve the original handout for the narrated `@playwright/test` configuration. This companion uses Node's built-in tests and the repository's existing Playwright driver, with **no new dependency or browser download**.

## Setup and input

Node.js 22+ is needed. In this directory run `npm run test:unit`, then `npm run start`. Open the **printed** loopback URL; the port is OS-assigned instead of shared 4173. Stop with Ctrl+C. There is no build step. The server serves only the two example pages and a local POST route; it does not serve source or private notes.

The first page costs $120 and every additional page $35, returned in **cents**. Work out the expected answer independently before opening `estimator.js`:

| Input | Expected |
| --- | --- |
| 1 page | 12000 cents |
| 3 pages | 19000 cents ($120 + $35 + $35) |
| 0, 1.5 or string `"3"` | RangeError, not a plausible quote |

The worked function is `12000 + (pageCount - 1) * 3500` after a positive-integer guard. Exercise in a practice copy: change the additional-page multiplier to `pageCount - 2`. The three-page assertion should report actual **15500** versus expected **19000**, and one page also fails. Diagnose the off-by-one charge, restore the original, and rerun the same assertions. Do not change expected 19000 to agree with the bug. `npm run test:local` also checks the local server's 200/400/413 paths. These supplied numeric examples do not establish safe handling of arbitrarily huge amounts.

## Visitor journey and worked browser check

1. Start at `/`, follow **Enquire about website design**. Expect `/enquiry.html?service=website-design` and the heading **Enquire about website design**. Opening the form directly skips the link check.
2. Submit empty fields: native required constraints should block POST; fill Name **Maya**, Email **not-an-email**, Message **I'd like a three-page site.** Submit: native email constraint should block POST. Read your browser's actual message; wording varies. These extra negative checks are companion exercises, not claims about a recorded negative run.
3. Correct Email to **maya@example.com**, then select **Send enquiry**. Expect one POST `/enquiries`, status **200**, and status paragraph **Enquiry received, Maya.** Reload: the status starts blank. This is a local test acknowledgement only: **no persistence, email or business inbox**.
4. Read `tests/enquiry-browser.mjs` as the worked automated solution: start the exact isolated server, navigate through the link, assert URL and heading, locate controls by label, arm the response wait **before** clicking, assert POST body/status and displayed feedback. Finally close browser/server even on failure. Non-loopback page requests are blocked.

The browser check needs the **already installed** `project/node_modules/playwright` and a compatible cached Chromium. From this folder, with your browser/cache environment already configured, run `npm run test:browser`; optionally append `-- --headed` on a desktop. `COURSE_CHROMIUM` may explicitly select an existing executable. No `npx`, install or automatic download is used. A missing cached driver/browser is a local setup limitation: don't call that a passing test. Headless check results are not a claim that the narrated headed Chrome window was watched.

The original handout's fixed-port `playwright.config.js`, `webServer` and `reuseExistingServer:false` remain unchanged there. This alternative starts its own server on an unused loopback port and never reuses an unrelated running process, so those fixed-port commands are **not** the commands for this companion.

## Honest validation boundary

The original server only requires three nonblank strings. It does **not** validate email grammar server-side. Direct HTTP with `not-an-email` is acknowledged, although the browser rejects that address before sending. The companion preserves this distinction; it is not production validation. It adds only bounded body size, explicit loopback lifecycle, no-cache pages and a hidden-until-JavaScript form to avoid accidentally leaking test fields through a fallback GET. The page displays the server's message even for an HTTP error; the test inspects status separately. Real security, data retention and delivery require a different, authorized backend—not this example.
