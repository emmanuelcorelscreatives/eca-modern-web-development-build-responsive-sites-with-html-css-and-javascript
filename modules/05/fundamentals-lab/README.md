# JavaScript fundamentals lab · lessons 20–23

This companion reconstructs the examples used in these four lessons. It is independent of the Cedar & Stone reference site. Each lesson has **its own sample pricing rules**; do not apply the values from one lesson to another. The existing lesson handouts remain valid and unchanged.

## Setup

Use Node.js 22 or newer for the terminal checks and preview. Open a terminal in this folder (the one containing `package.json`). There is nothing to install.

```sh
npm test
npm start
```

Stop the preview with Ctrl+C. Open the printed `127.0.0.1` address for the lesson 22 and 23 browser links. The port is chosen automatically, so use the printed address rather than the port shown in the video. Use HTTP, not `file:`, for the modules. For the Console-only practice, use a blank Chrome tab. Open Console with Ctrl+Shift+J (Windows/Linux) or Command+Option+J (macOS). Read and type the blocks before running them; use Shift+Enter for a new line. The same blocks also run in Node with the commands below.

## Lesson 20 · Values, decisions and loops

1. Predict `80 * 3` → `240`, `3 >= 3` → `true`, and `2 >= 3` → `false`. Compare `'80' + 3` → string `'803'` with `80 + 3` → number `83`. Check the type if the Console presentation is unclear.
2. Open [`20-visits/console.js`](20-visits/console.js), extracted from the original handout. Before running the whole block, try only the three named inputs and the loop: start at 1, include `visits`, increment by 1 and add only the visit price each pass. At 3 visits the running subtotals are **80, 160, 240**.
3. Run `node 20-visits/console.js`, or enter the full block in the Console. Change only `visits` in a practice copy. Predict each result before running it.

| Input | Running subtotals | Discount | Total |
| --- | --- | --- | --- |
| `2` | 80, 160 | 0 | $185 |
| `3` | 80, 160, 240 | 24 | $241 |
| `0`, `2.5`, or `'3'` | None | Not calculated | Instruction only: `Enter a positive whole number of visits.` |

Check your implementation against the supplied block: `Number.isInteger` and the positive-count guard run before the loop; the discount starts at zero and changes for `visits >= 3`; the $25 fee is added **once**, after the discount. These are small practice inputs, not production limits or payment logic.

## Lesson 21 · Shape, selection and transformation

The original handout has the individual Console steps. Run [`21-data/console.js`](21-data/console.js) as one block or via `node 21-data/console.js` for a repeatable comparison. Work in a blank tab if following the handout line by line, so previous `const` declarations don't conflict.

1. Inspect `estimator.options[0]`, then its `unitPriceCents`. Expect **30000**. Inspect membership for `gallery` and `contact`; expect **false, true**. Each source option has **four** properties (`id`, `label`, `unitPriceCents`, `units`); the transformed line adds a fifth. Use these named properties if the spoken count is unclear.
2. Filter options by **ID** using `selectedIds.includes(option.id)`. Expect `landing`, then `contact`, without removing `gallery` from the source. Map the selected objects to new quote lines. Expect `[30000, 24000]` cents; contact uses `2 * 12000`. These are line amounts, not a computed grand total.
3. Change `selectedIds` to `['gallery']`. Predict and rerun the filter, then map the **new** selection. Expect one `gallery` line for **8000** cents. Compare the old arrays: the earlier IDs and amounts remain unchanged. Filter returns a new array of the old option objects; map creates new line objects. The original options still have no `lineTotalCents`.

## Lesson 22 · Extract a browser-independent calculation

1. Open `/22-modules/starter/index.html` from the preview index. It displays **$265** with prefilled 3 and 75. Read [`starter/app.mjs`](22-modules/starter/app.mjs): it converts both controls to numbers, then calls a zero-argument function that closes over the page-derived values and fixes the fee at 40. This starter is reconstructed from the narration, not an original download.
2. In a practice copy, move the arithmetic into `estimate.mjs`. Give it one object parameter with `{ hours, hourlyRate, setupFee }`, export `calculateEstimate` by name and return a number. Import it from `app.mjs` using `./estimate.mjs`; keep `document`, input conversion and the dollar sign in `app.mjs`. Keep only the app module's script tag in HTML. Compare to the [reference solution](22-modules/solution/estimate.mjs), extracted from the original handout.
3. Open `/22-modules/solution/index.html`: it still displays **$265**. Both pages read the prefilled inputs at initial load only; this exercise does not add input event handlers or validation. Run `node 22-modules/solution/check.mjs` with no page. Expect `{ design: 265, maintenance: 140, noSetup: 100 }`: 3 × 75 + 40, 2 × 50 + 40, 2 × 50 + 0. The separate caller verifies the module does not depend on page objects; the browser preview verifies the display.

## Lesson 23 · Diagnose before repairing

Lesson 23 uses a **different estimator** from lesson 22. The recording refers to a prepared `estimator.js`; the lesson 22 handout supplies `estimate.mjs` with a different rule. Use this lesson's [starter](23-debugging/starter/estimator.js), reconstructed from the saved demonstration. Do not rename or edit lesson 22 to follow along.

1. Open `/23-debugging/starter/debug.html`. For 5 standard hours, expected is **$520** (`120 + 5 × 80`), but actual is **$505**. The fifth hour still belongs at $80; the sixth is the first at $65.
2. Open Chrome DevTools (Ctrl+Shift+I or Command+Option+I) → **Sources**. Open `estimator.js` under `23-debugging/starter/`, set a breakpoint on **line 6** (`total += hourlyRate;`), and reload. Before that line executes, confirm `hours = 5` and `rush = false` in Scope. Add `hour`, `hourlyRate`, `total`, and `total + hourlyRate` to Watch. Open the Console drawer with Escape and enter this expression **while paused**:

   ```js
   ({ hour, hourlyRate, totalBefore: total, totalAfter: total + hourlyRate })
   ```

3. Resume (F8 or the Resume button) after each snapshot. Record the values before checking this reference trace:

   | Hour | Selected rate | Total before | Preview after |
   | --- | --- | --- | --- |
   | 1 | 80 | 120 | 200 |
   | 2 | 80 | 200 | 280 |
   | 3 | 80 | 280 | 360 |
   | 4 | 80 | 360 | 440 |
   | 5 | **65** | **440** | **505** |

4. At hour 5, `total` is still correct **before** the addition. The first divergence is `hourlyRate` chosen on line 5 by `hour >= 5`. Remove the breakpoint and resume without changing any values or source. The page still displays **$505**, which is the intended end of the recorded diagnosis.
5. **Optional repair after the recorded exercise:** change `>= 5` to `> 5` only in a separate practice copy, or open `/23-debugging/extension-repair/debug.html`. Expect $520 at 5 standard hours. Check 4 → $440 and 6 → $585 to show the boundary moved correctly; the 5-hour rush case rounds to $650 and is a supplemental check, not the recording's sample. Keep the starter intact for repeating the trace.

## Companion provenance and limits

These are local authoring repairs, not recovered original downloads or new execution captures from the recording. Lessons 20–21 retain the original small inputs and Console operations, with a repeatable scope for reruns. Lesson 22's solution files are extracted from its existing handout; its starting app is newly reconstructed from the spoken page-coupled code. Lesson 23's starter is newly reconstructed from the demonstrated function and stated sample, with one blank line so the rate decision and addition match the narrated line numbers. The separate repair is an extension beyond the lesson's unchanged diagnostic ending. No narration or original download was modified. The pricing examples accept the supplied numeric practice cases; lesson 22–23 are not validated real-world quote APIs.

`npm test` checks these independent fixtures, including the expected wrong result in the diagnostic starter. A passing test of that wrong result means the teaching defect was preserved, not that the starter's pricing is correct. Browser debugger verification can establish actual pause values, but does not replace performing the Sources/Watch/Console steps yourself. Keep your observed trace separate from the reference table.
