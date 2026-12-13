# Runnable lesson examples

From `project/`, run `npm start -- examples`. Open the printed origin for the browser lab index, or append the path shown below. Each starter intentionally demonstrates a specific problem: reproduce it before inspecting the solution. These examples don't change the integrated site.

## Lesson 7 · Meaningful navigation

Open `/navigation/starter.html`. Disable page styles in the browser, then find the link to repair services by text alone. “More” leads there but doesn't say where. In `/navigation/solution.html` it reads “Services.” Check that the link still works and the linked pages use “Services” as well.

## Lesson 13 · Narrow overflow

At 320 CSS px, open `/overflow/starter.html`: `document.documentElement.scrollWidth` exceeds `innerWidth`. Read the long service name and look at the tiny paragraphs. In `/overflow/solution.html`, allow cards to shrink and text to wrap; paragraphs use normal text size and line height. Verify that the page no longer scrolls horizontally. Repeat with browser zoom separately.

## Lesson 19 · Enquiry error feedback

Open `/enquiry/starter.html` and Tab to **Send enquiry**, then press Enter. It shows “Check this field” and doesn't focus or describe the first invalid input. In `/enquiry/solution.html`, the same action focuses Name, associates “Enter your name” with it and keeps email help separate from its error. Fix all fields with made-up values and check the local-only status. Neither example actually sends anything.

## Lessons 24 and 25 · Quote rules and boundaries

Run `npm run demo:quote` for the four-hour quote rules: one hour standard 6500 cents, four standard 16900, four rush 19900, eight standard 31300. Invalid hours return `INVALID_HOURS`. There are no charges.

Lesson 25 is a **different estimator** (units, 10-unit boundary, values returned in dollars). To reproduce the seeded failure in a POSIX shell:

```sh
CHALLENGE_STARTER=1 node --test examples/quote-boundary/estimator.test.mjs
node --test examples/quote-boundary/estimator.test.mjs
```

In PowerShell set `$env:CHALLENGE_STARTER = '1'` for the first command, then `Remove-Item Env:CHALLENGE_STARTER` before the second. Expect the starter to fail 8 of 13 cases: it returns 500 instead of 460 for 10 units, and doesn't reject seven invalid inputs. Repair the inclusive comparison and use `Number.isInteger` and the 1–100 range before calculating. The solution passes all 13.

## Lesson 31 · Malformed preferences

For the **saved lesson's exact** `business-site.preferences` key and `{ version: 1, cardDensity }` contract, use the [independent starter and repair lab](../../modules/06/dom-lab/README.md#lesson-31--repair-the-actual-card-spacing-loader). The integrated check below is a different application/schema, not a reproduction of that lesson's failing loader.

Use the **site** preview, not the examples origin. On Services choose Compact, reload and check it stays selected. In the Console on this local practice page only, run `localStorage.setItem('cedar-stone.preferences', '{broken')` and reload. Expect Comfortable and a repaired JSON object under the same key. Try `'null'` and `'{"spacing":"other"}'` too. Remove this project key afterward with `localStorage.removeItem('cedar-stone.preferences')` if you want to start over. Do not clear other sites' storage.

## Lesson 37 · Retain the last good list

Open `/api-retention/starter.html` and choose Failed. The starter clears the sample list too early, despite the status claiming otherwise. In `/api-retention/solution.html`, Slow keeps the list readable until the replacement arrives. Malformed and Failed retain the last good list, including a replacement from a previous healthy response. Repair both the early clear and the missing shape check; keep `response.ok` and catch. These are in-memory fixtures. Add `?http=1` to the solution URL, then choose **Refresh services** to fetch the included synthetic JSON file over local HTTP instead. Don't count either mode as a test against a real API.

## Lesson 43 · Verify the destination and status

Open `/release-links/starter.html` and click Services. Network shows a 404 for `service.html`. In `/release-links/index.html`, the anchor points to `services.html`: verify both the successful response and the Services heading. This is a local regression check, not a public release observation.

## Lesson 46 · Repair a visible focus regression

In `/focus-regression/starter.html`, Tab three times to **Send enquiry**. The button gets focus, but its focus outline is missing. In `/focus-regression/solution.html`, the outline appears. Shift+Tab to Email and then Tab back to confirm. The lab ends at the button; there is no enquiry backend, and there is no need to submit the form.
