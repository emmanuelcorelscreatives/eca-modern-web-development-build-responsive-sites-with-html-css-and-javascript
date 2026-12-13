# Two separate estimator exercises · lessons 24–25

Use Node.js 22+ and a text editor. No npm packages, browser or local server. Do not combine the two contracts: L24 returns a USD-cent breakdown or `{ok:false,errorCode}`, whereas L25 takes a single service-unit count, returns a number, and throws on invalid input.

## L24 · Build the hourly quote in a standalone folder

`24-hourly/` contains the three original rule/calc/caller files, extracted side by side exactly as the lesson expects. Open that directory in your editor and run `node try-quote.mjs` there. The integrated site's own estimator uses the same rule but isn't the prerequisite for this folder. In a practice copy write the three constants first, guard the request shape before destructuring, then guard `hours` and `turnaround` in that order. Only then compute labor, subtotal, labor-only discount, flat rush and total. Read [quote.mjs](24-hourly/quote.mjs) as the worked result; console output belongs to the caller.

| Input | Expected |
| --- | --- |
| 1 standard | 6500 cents |
| 3 standard | 14500; no discount |
| 4 standard | 16900; first discounted hour count |
| 4 rush | 19900; +3000 over standard, same labor discount |
| 5 standard | 20500; labor discount 2000 |
| 8 standard | 31300 |
| 0, 9, 2.5, `"4"`, missing or non-finite hours | `INVALID_HOURS` |
| numeric 4 with `same-day`, `Rush`, or missing turnaround | `INVALID_TURNAROUND` |
| omitted request, `null`, array or number as request | `INVALID_REQUEST` |

Predict the 4-hour rush fields before running: booking 2500, labor 16000, subtotal 18500, discount 1600, rush 3000, total 19900. All amount fields end in `Cents`. If a learner instead discounts subtotal they get 1850 discount and 19650 total; inspect the component rather than changing the expected total. Check `ok` before reading a price; invalid responses have no price. Run `node --test check.test.mjs` from `24-hourly/` for boundary, breakdown and guard assertions that supplement the narrated printout.

## L25 · Isolate the two repairs

Read the original review notes, then predict 9 → 460, 10 → 460 and 11 → 496. The equal nine- and ten-unit totals have different reasons: 9 gets no discount; 10 gets 40 off its 400 service charge. The fixed 100 is not discounted. Inputs 1 and 100 are allowed; 0, -1, 2.5, `'10'`, NaN, Infinity and 101 must throw `RangeError('units must be an integer from 1 to 100')`.

- **Before:** use the unchanged [existing starter](../../../project/examples/quote-boundary/starter.mjs). From `project/examples/quote-boundary`, run `CHALLENGE_STARTER=1 node --test estimator.test.mjs` (PowerShell: `$env:CHALLENGE_STARTER='1'`, then run the node command). Expected **5 pass / 8 fail**, exit 1: 10 gives **500** instead of 460, and all seven forbidden inputs fail to throw.
- **Threshold only:** in a practice copy change just `>` to `>=`. The new `25-threshold-only/` directory is that exact intermediate step with the original test beside it. From that folder, `node --test estimator.test.mjs` expects **6 pass / 7 fail**, exit 1. The threshold and its neighbors pass; the forbidden inputs still fail. Treat this as a diagnostic, not a finished repair.
- **Finished:** add the integer/range guard before arithmetic in your copy; compare with the unchanged [existing solution](../../../project/examples/quote-boundary/solution.mjs). From its folder run `node --test estimator.test.mjs` without `CHALLENGE_STARTER=1` (PowerShell: remove the env var). Expected **13/13 pass**, exit 0. If you prefer the original filenames, save the download's calculation as `estimator.mjs` and original test as `estimator.test.mjs` beside it. Run the same command after each edit. Do not weaken the tests to match defective output.

Keep first-run observations alongside your repair notes. To transfer the method back to L24 use **3, 4 and 5 hours** and a forbidden value, and expect the hourly result object rather than a unit quote or thrown error.
