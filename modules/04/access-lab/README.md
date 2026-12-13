# Accessible interaction practice · lessons 13–19

These are independent saved-lesson examples, not replacements for the later integrated site's form, menu or business rules. Use a text editor and desktop browser. Copy a practice folder before editing and retain its reference. Save, then reload the **same** HTML address. For L14–17, open the HTML files directly. With Node22+ you can instead run `node preview.mjs` here and append their paths to its printed loopback URL; no packages/install required. It chooses an unused port; stop with Ctrl+C. The preview forbids form submissions with `form-action 'none'` and rejects POST. There is no receiver or delivery success. Use made-up inputs only.

## L13 · Width and readability are separate checks

Reuse the unchanged [Harbor Home Services overflow starter and solution](../../../project/examples/README.md#lesson-13--narrow-overflow). Open those HTML files directly, or from repo root run `node project/server.mjs examples` and use `/overflow/starter.html`. This is not L12's Cedar Lane example; the long service name is intentional. At normal zoom inspect both cards, then use **actual browser Zoom 200%**, narrow the window toward 320 CSS px and record the original review sheet's `innerWidth`, `clientWidth`, `scrollWidth`. Preview scaling and simply setting a viewport width are not actual zoom.

In your copy remove only `min-width:26rem` from `.service-card`, save, reload at the same zoom/width. A fitting border with the long heading still extending tells you the second problem remains. Add `overflow-wrap:anywhere` to `.service-card h2`; then change card paragraphs from `.7rem/1.1` to `1rem/1.5`. Keep the entire **ResidentialMaintenanceAndEmergencyServicePlans** name and all copy. Do not hide overflow or shorten the test input. Expected: complete heading wraps inside the card, readable paragraph lines continue vertically, navigation remains available, and no page-level horizontal scroll. Read through both cards even when scrollWidth matches clientWidth; clipped content can hide inside a box. Wide100% and narrow200% must both be checked. The existing supplemental solution instead uses `min-width:0` and applies wrapping at card scope: valid equivalent broad scope, not an exact recording of the scene's heading-only edit. No new duplicate fixture or old test replay is needed.

## L14 · A name, guidance and correction are three relationships

Start at [starter.html](14-labels/starter.html), a reconstruction of scene2's paragraph-plus-textarea. Its visible **Project summary** is not an associated label. In your copy replace the paragraph with `<label for="project-summary">Project summary</label>`; do not change `id="project-summary"` or `name="projectSummary"`. Click the label and inspect the textarea's computed accessible name; it should be **Project summary**.

Add the guidance paragraph with `id="summary-help"` and connect `aria-describedby="summary-help"`. Compare the exact extracted [normal state](14-labels/normal.html): guidance **In a few words, tell us what you need.**, hidden correction, no `aria-invalid`. Exercise: change just the reference to `summary-help-text`; the guidance stays visible but no longer supplies the intended description. Restore it.

Compare [the exact error state](14-labels/error.html). Show the error **Enter a short project summary.**, set `aria-invalid="true"`, and add **both** `summary-help summary-error` references. Expect the same name and a description containing guidance then correction. Restore normal by hiding the error, removing invalid state, and removing its reference as well. Hidden referenced text can still contribute to descriptions, so hiding alone is not a complete reset. These are **static markup states**: typing does not switch them or validate a submission. A stable label names the field; the correction doesn't replace that name.

## L15 · Align reading, visual and Tab order

Open [keyboard-demo.html](15-keyboard/keyboard-demo.html). Services is visually first but Enquiry is written first; focus outlines are suppressed. Tab into the page: expect **Enquiry first**, despite the layout. In a copy move the Services anchor before Enquiry, remove `.services-link {order:-1}`, remove the blanket `outline:none`, and add `a:focus-visible, input:focus-visible, summary:focus-visible {outline:3px solid #174ea6; outline-offset:4px}`. Compare [solution.html](15-keyboard/solution.html).

Expected clean forward sequence: **Services → Enquiry → See enquiry options → Project name → What happens next?**. Shift+Tab reverses it. Type **Website refresh** at Project name; go back one stop and forward again. At the native summary press Space twice: explanatory text opens/closes, focus stays at summary. The paragraph and headings are not extra Tab stops. Following Services with Enter should reach `#services`; reset before another full sequence. No positive tabindex, custom keyboard handler or complete business menu is required for this small sample.

## L16 · Use the browser's declared constraints

Open [enquiry-fields.html](16-fields/enquiry-fields.html), the exact original. Submit **invalid** samples only; stop before submitting the fully valid form. A form with no action defaults to the current document and GET, so **no destination is not the same as no submission**. This is why the local preview explicitly blocks form actions; direct-file users must follow the stop instruction. The fields are not a real business service.

| Step/input | Expected native constraint, not fixed tooltip wording |
| --- | --- |
| All blank, Check fields | Focus Your name, required/valueMissing |
| Name **Alex Rivera**, email **alex**, optional phone blank | Email typeMismatch |
| Email **alex@example.com**, Service unchanged | Service valueMissing; phone blank remains valid |
| Select **Consultation**, locations **0** | rangeUnderflow |
| Locations **2.5** | stepMismatch |
| Locations **51** | rangeOverflow |
| Locations **2**, details empty | details valueMissing |
| Details **We need help.** entered by typing | tooShort (minimum20 characters) |
| Details **Please service two offices.** | Meets minimum; **stop before Check fields** |

Range endpoints1 and50 are accepted. `type=tel` permits different formats, not a strict phone grammar; `autocomplete` is a hint, not a validity rule. Name accepts spaces/punctuation without imposing two words and has maxlength80; details maxlength1000 limits entry, not meaning. A client constraint doesn't prove a mailbox exists or replace server validation. Don't add an arbitrary domain pattern.

## L17 · Compare messages without claiming a send

Open [feedback-states.html](17-feedback/feedback-states.html), exact static original with its visible **Two sample outcomes shown for comparison. This page does not send a message.** Read the error without relying on its red styling: **Enquiry not sent. Correct the email address below, then try again.** Follow the summary link and confirm `#email`, the Email address control, and its `email-hint email-error` description. The seeded value is **alex.example.com**. Changing it does **not** clear the static error. The separate **Example: sent** notice contains **Enquiry sent. Your message was received. You don't need to send it again.** This is sample wording only, not actual receipt. Exercise: hide color declarations temporarily and see whether the text still names outcome/correction. Don't promise response times or actual delivery without evidence.

## L18 · Supply the actual earlier pages before adding the fragments

The handout supplies only a menu/form/CSS, not a complete runnable site. [18-enquiry/index.html](18-enquiry/index.html) is a **new assembly** on the exact earlier L12 Cedar Lane three-page example: it preserves that site's brand, service copy, Contact content and layout, replaces only navigation and appends the original form and styles. The original L06 four-page Cedar & Stone build is a different valid starting project: do not drop its About page to match this three-page demonstration.

Run the local preview above and open `/18-enquiry/index.html`. A browser opened directly can also render it. A new **form-action 'none'** meta policy on contact prevents accidental valid submission without altering the original visible controls or inventing a receiver. The HTTP preview sends that policy as a header too. Keep the original `action="/enquiries" method="post"` to understand the intended route; neither declaration creates that service.

1. From a fresh load Tab to **Cedar Lane Studio**, then **Menu**. Enter opens the native disclosure. Tab passes **Home → Services → Enquire**; follow Enquire. On Contact only Enquire has `aria-current="page"`. Each other page moves the marker to its own link. The title/heading remain Contact from L12; Enquire is the navigation label, not an invented new filename.
2. With the menu closed, its three links leave the Tab path. Space on Menu also toggles, but does not move focus into its links. Do not add a second hidden nav or tabindex ordering.
3. Contact fields in order: **Your name (required) → Email address (required) → Service needed (required) → Tell us about your enquiry (required) → Send enquiry**. Help is connected via `email-help` and `details-help`. Details has no arbitrary minimum; it is simply required. Select choices **Consultation, Maintenance, Other service** are supplied demonstration placeholders, not Cedar Lane's verified service taxonomy. If adapting to a real site, replace them from that site's documented services.
4. Submit empty fields: expect native focus on `enquiry-name`; type **Alex Example**, then **alex@** in email and attempt again: email needs correction. For a final keyboard pass choose Consultation and a short non-personal description, return to Menu and toggle; **do not Send enquiry when completed**. No success message or receipt is expected. Native wording varies.
5. In your own copy repeat this assembly using your real earlier pages, keeping all page content and links. The runnable assembly here is a worked example of the missing prerequisite, not recovered original site files. No browser JavaScript or integrated project's custom error UI is part of this L18 step.

## L19 · Reuse the exact review already supplied

Use [the unchanged enquiry starter/solution](../../../project/examples/README.md#lesson-19--enquiry-error-feedback). Original name is `enquiry-review.html`; existing companion uses `enquiry/starter.html` and `enquiry/solution.html` under the examples preview. They retain the exact original form and supplied script replacement; no duplicate files or replay needed.

Tab to Enquiry, Enter, then **Avery Lee**, leave Email empty, **Please call me about a new website.**, Tab to Send enquiry and Enter. Starter expectation: **Check this field.**, focus stays on button, Email description still `email-help`. Replace only the existing script with the original `enquiry-repair.js` content; keep `novalidate`, native required/type declarations, error paragraphs and labels. Repaired expectation: **Enter your email address.**, focus Email, `aria-invalid="true"` and `aria-describedby="email-help email-error"`. Type **avery**: format instruction. Change to **avery@example.com**: error/invalid clear immediately and description returns to help only. Complete with keyboard: **Demo only: fields passed this page's checks; nothing was sent.** Editing again clears stale success. Name/Message errors use their own IDs; first-invalid follows document order. This script deliberately prevents any send. Keep expected and actually observed before/after separate in the original worksheet. A receiving service, screen-reader announcements and manual full-site acceptance are not verified by this local exercise.
