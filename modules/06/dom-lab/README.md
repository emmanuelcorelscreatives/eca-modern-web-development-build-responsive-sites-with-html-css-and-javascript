# DOM and saved choices · lessons 26–31

Use Node.js 22+ with no installation. From this folder run `node preview.mjs` and open the printed loopback address. Select a lesson on the index; stop the server with Ctrl+C. Use the **same running origin** for reload/navigation checks. Restarting changes the port and therefore storage. HTTP is required; `file:` is not equivalent. These are independent lesson fixtures, not another version of the integrated site.

## Lesson 26 · One activation, one handler

Open **26-events/solution/index.html**, with Console visible. Click once, then focus the native button and activate it once with Enter and once with Space. Expect the count to increment once per activation (1, 2, 3), `Event type: click` and `Listener attached to: request-estimate`. Reload for a fresh counter; clearing visible Console text alone need not reset `console.count`.

Open **26-events/duplicate/index.html** and click once. Expect two count messages (1 and 2). Inspect the two setup calls: each creates a different anonymous callback. Exercise: remove the duplicate setup path and use one named handler and one registration; compare the supplied solution. Do not attach a separate keyboard handler to a native button. Both scripts are extracted from the handout; only their standalone HTML wrapper is new.

## Lesson 27 · Text stays text

Open **27-text/index.html**: expect Kitchen refresh, $2,400, the planning/installation note and one Status: Draft paragraph. The complete three files are extracted from the handout. In this page's Console call:

```js
renderEstimate({ projectName: '<strong>Garden room</strong>', total: '$2,400', note: '5 < 8 and 9 > 3', status: 'Draft' });
document.querySelector('#project-name').children.length // 0
```

The literal tag characters and comparison signs must stay visible, with no strong element inside project-name. Call `renderEstimate` again with another status and verify there is still only one status paragraph. Exercise: find the smallest text targets and explain why replacing the whole article's textContent would destroy its structure. The original handout's alternate executable-looking string is not needed for this harmless check; do not change the renderer to innerHTML.

## Lesson 28 · A fallback is not a storage rewrite

Open **28-storage/preference.html**. Its exact key is `business-site:display`, with `{ version: 1, density: 'comfortable' | 'compact' }`. Choose Compact, inspect the key and reload. For each trial below, set only this key in Console, then reload:

```js
localStorage.setItem('business-site:display', '{broken');
// Separate trials, reload after each:
localStorage.setItem('business-site:display', JSON.stringify({ version: 2, density: 'compact' }));
localStorage.setItem('business-site:display', JSON.stringify({ version: 1, density: 'huge' }));
localStorage.removeItem('business-site:display');
```

Expect Comfortable and `Display density: comfortable` for all four. The saved lesson returns a fallback but **does not rewrite** an invalid entry; inspect both page and storage rather than assuming repaired persistence. Choose Compact again to write a valid value. Never clear all storage. Exercise: explain why parsing successfully does not prove the version and density are acceptable. The original catches storage failures too, but persistence then cannot be promised.

## Lesson 29 · Browser checks do not send an enquiry

Open **29-feedback/validation-demo.html**. Empty-submit gives “Enter an email address.” and “Describe what you need.” and focus on Email. Try `not-an-email` plus a made-up message: expect the email-format message. Correct to `learner@example.test` and submit: expect “Your enquiry passes this browser check. Nothing has been sent.” Edit a field: expect “Changes made. Check the enquiry again.”, not a stale success. `novalidate` disables native submission popups, not the constraints read by checkValidity. Exercise: trace preventDefault, firstInvalid and the input listener separately. Neither these messages nor client-side validity prove server acceptance. Do not enter real personal details.

## Lesson 30 · Reuse the existing list and shared script

Open **30-guided/services.html**. These are the original four handout files extracted intact. Choose Care: only Monthly care is visible and the count is one. Choose Name: Z to A, then All services: Site refresh, Monthly care, Landing page and three shown. Go to Contact and return using its navigation, then reload: choices and visible order persist. The exact preference key is `harbor-service-preferences` with version/category/sort, not either spacing schema from lessons 28 or 31. Only view choices are saved.

On Contact, empty-submit shows all field errors and focuses Name. Supply a made-up name and message, try malformed email, then correct it: expect “Enquiry details look ready. This demo has not sent a message.” Editing clears stale status. Browser-native validation wording varies. Exercise: follow the same script on each page and find the element guards that allow the other page's controls to be absent. Sorting moves the existing three nodes; repeated changes must not duplicate them. The included hidden rule keeps hidden items hidden even with explicit display styles.

## Lesson 31 · Repair the actual card-spacing loader

The recorded directions say to open the previous project, but lesson 30 supplies **filter/sort**, not the required **card spacing** control. Its key and selectors differ. The prior integrated project also uses a different schema. Do not paste lesson 31's script into either and assume the exercise is complete.

This companion adds the missing independent `services.html` with `#card-density`, `[data-service-list]`, actual spacing CSS and `scripts/preferences.js`. The **starter** loader is newly reconstructed from scenes 9–10; the **solution** script is extracted intact from the original reference. Both pages use **business-site.preferences**, version 1, **cardDensity**. They share that key on the same preview origin so the failing value can carry to the repaired page intentionally. Other lessons' keys stay separate.

1. Open **31-recovery/starter/services.html**, choose Compact and reload. The control and tightened cards must agree. Inspect the stored `{"version":1,"cardDensity":"compact"}`.
2. On the same origin set `localStorage.setItem('business-site.preferences', '{"version":1,"cardDensity":"compact"')` and reload. The final closing brace is missing. Expect an uncaught SyntaxError; initialization stops before the change listener attaches. Record this expected teaching failure separately, not as a passing learner result.
3. Work in a copy of the starter script: guard only JSON.parse, check `isPreferences`, and call `resetPreferences` for missing, unparsable and wrong-shape values. Compare **31-recovery/solution/services.html** while leaving the bad key intact. Expect Comfortable, comfortable spacing, rewritten `{"version":1,"cardDensity":"comfortable"}` and no uncaught parsing error.
4. Repeat with valid JSON `{"version":1,"cardDensity":"dense"}`. Expect the same repaired default. Then choose Compact and reload: valid preferences must still return. Check missing, null and array values if extending the exercise. Remove only this project's named key afterward if desired.

The original reference assumes working localStorage: getItem/setItem are outside the parse catch. Denied storage or quota failure is **not** fixed by this lesson's reference; don't call it storage-unavailability hardened. Lesson 28/30 already demonstrate a different fallback policy. Keep these distinctions when adapting the code. The original filled test record is a worked expectation, not evidence of a run you performed; write your own input/result observations separately.

## Scope and checks

Original downloads are preserved. Newly extracted files and newly reconstructed page/setup fixtures are labelled above. Run `node --test check.test.mjs` in this folder for the focused setup/contract checks; browser keyboard, DOM, feedback and persistence checks require a browser, not a passing source scan. No build, external API, real submission or deployed-site acceptance is implied.
