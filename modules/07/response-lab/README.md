# Local response lab · lessons 32–35

This companion turns the saved demonstrations into four runnable stages. Their data shapes are deliberately different. No API account, installation, or external network access is needed. With Node.js 22 or newer, open a terminal in this folder and run `node preview.mjs`. Open the printed loopback URL and select the lesson. Use HTTP, not `file:`; stop with Ctrl+C. The server chooses a free port instead of using the video’s fixed port.

## Lesson 32 · Trace the two waits

Open **32-trace**. In Console, reload and predict whether C appears before D. The expected order is **A, B, C, D (200), E**. Inspect the Network response at `/32-trace/api/services.json`: it is a bare array containing Site audit, Landing page and Content refresh. Inspect E for the parsed array. `fetch` returns a promise; the first `await` yields the response; the second yields the data. C runs while the caller is waiting on neither promise. This exact successful-request fixture does not demonstrate failure handling; see lesson 34.

## Lesson 33 · Loading is not empty

Start `node preview.mjs populated --show-wait`, open **33-states**, and inspect the status, list and longer empty message separately. The optional delay is a local test aid; alternatively omit it and use the browser's slow network setting. Loading shows **Loading services…**, zero list items and a hidden empty message. After the response, **2 services available.** appears with Consultation and Site review and their descriptions; the empty message stays hidden.

Stop the server and run `node preview.mjs empty --show-wait`. Use the new printed address, open the same lesson and verify that **No services available.** appears only after the successful empty response. The longer message now appears. A third local run with `node preview.mjs error --show-wait` returns 503; it shows **Could not load services. Reload to try again.**, not an empty-result claim. This catch is a small companion fix: the original handout threw on an error but could leave Loading visible. Restore the default by omitting the state argument. No edits to the source data are required.

## Lesson 34 · Failure, retry and overlapping refreshes

Open **34-refresh** with the normal preview. Use Network and the page together; wait for the final status before each next step unless testing overlap.

| Action | Expected result |
| --- | --- |
| Load services | Website refresh and Site maintenance; `Services updated.` |
| HTTP 503 | HTTP 503 in Network; newest attempt reports failure; both prior services remain. |
| Choose Offline in Network without reloading, then Load services | No usable HTTP response; same last-list message. Restore connectivity and click Load services to retry. |
| Empty result, then HTTP 503 | First a 200/empty array clears the list; the failure then says the last result was empty. |
| Slow result, then immediately Load services | Newer list and success status remain after three seconds; Outdated offer never replaces them. |
| Slow HTTP 503, then immediately Load services | Newer success holds even after the older error would have arrived. |
| Slow HTTP 503 alone after a success | It is still newest when it fails, so it reports failure and retains the list. |

Explain why cancellation alone isn't the state rule. Trace `newestRequest` on the success path, catch and finally; the newest result owns the list/status, and only its finally may clear the active controller. The browser code is extracted from the handout; the Node preview replaces the Python server for bounded loopback-only practice, preserving case values and default delay.

## Lesson 35 · Validate the whole response before rendering

Open **35-validation**. The valid sample shows Home visit (**From $45.00**) and Garden plan (**From $120.00**). Select **String price** with Console open: expect `Listing data rejected:` and both former items still present. Select **Tag-like text**: expect one heading showing `<img src=example.jpg>` literally, no image child and no resource request for that name. The inert tag text substitutes for the handout's executable-looking string; the text-vs-markup lesson is the same. Select **Valid empty**: the list clears without a rejection. Use **Valid sample** to reset without reloading.

For an exercise, predict and then inspect what the validator does with duplicate IDs after trimming, blank or oversized text, a negative/unsafe/fractional price, a null entry and 51 services. Expect the *entire* candidate rejected before rendering. The reference uses `Set` plus field checks, returns only the four accepted fields, and uses `textContent` rather than an HTML template. It does not coerce string prices or combine inspection of in-memory samples with a live API claim.

## Check the companion and record scope

From the repository root, run `node --test modules/07/response-lab/check.test.mjs`. It checks local HTTP/data contracts and the shared quality-lab illustration comparison; it does not run the browser journeys. Record actual Network/Console/page observations yourself. The original handouts are unchanged. Files here are extracted companions with the described error-handling and sample-control additions, not recovered original files or evidence against a live API. The preview serves only known paths and accepts GET; use it for local synthetic practice only.
