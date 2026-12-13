# Portfolio review companion · lessons 44–49

Start from your own tested site and actual release records, as the lessons require. This companion supplies **local practice where the repository has no corresponding release or page**. It does not replace public enquiry/receiving-service evidence or a host's recovery check. Original lesson downloads remain unchanged. No accounts, install, external service or publishing commands are needed for this local route.

## Start here

Node.js 22+ is required. From this folder, run `node preview.mjs`, keep the terminal open and open its printed loopback URL. The preview chooses its own port. Stop with Ctrl+C. Files are read-only snapshots; no disk/site/Git data is changed when the preview changes its local main selection. Use the **same running server** throughout reload/recovery practice; another port is another storage origin.

- [Eight-stage review route](evidence/index.md)
- [Blank check record and worked expectations](evidence/checks.md)
- [Decisions and boundaries](evidence/decisions.md)
- [Actual local handover](HANDOVER.md)
- Focused setup checks: `node --test check.test.mjs` in this folder. No dependencies to install.

## Lesson 44 · Polish, don't rebuild

The narration uses **Riverside Repairs**, not Cedar & Stone. `/riverside-starter/` and `/riverside-solution/` are new minimal editorial comparison pages, not copies of a previously captured site. In the starter, “Learn more” points to `contact.html` while “Get started” points to `services.html`; both look like buttons. Before editing, write what each label actually promises. In a practice copy, change the title to **Small home repairs | Riverside Repairs**, heading to **Help with small home repairs**, and opening to **Explore the repairs we handle, then send us the details of your job.** Name the contact link **Send a repair enquiry**, and services link **Explore repair services**; remove the services link's button class. Compare the solution. Keep both destinations unchanged.

Check the Services and Contact openings against the supplied solution, read the three-page journey, and narrow the viewport: the action row should wrap without hiding the ordinary services link. Categories remain Furniture assembly, Fixture installation and Minor repairs. These are fictional sample services, not verified business claims. The minimal comparison destination deliberately has **no invented enquiry form or estimator**: the saved scene does not specify their fields. Use the existing [Cedar & Stone site](../../../project/README.md) for the working journey; do not overwrite it with the Riverside example.

## Lesson 45 · Equivalent inputs in two engines

Use the original worksheet and the same route in each engine. For local practice start at `/main/`, follow **Explore garden services**, then **Practise an enquiry** to `enquiry.html`. This separate sample has the reference site's exact form IDs and behavior. Empty-submit should focus Name and expose four errors. Enter **Avery Lee**, **not-an-email** and **Cross-browser test. Please disregard.**; select **Garden planning** for the extra required service field. Submit again and inspect the email error and retained values. Correct only the email to **avery@example.com**, then activate **Check enquiry** once. Expected: **Enquiry checked locally. Nothing was sent or saved.** Record the actual result, browser version, width and zoom. Use clean contexts for comparable starting storage.

The supplied `.com` sample address is used only inside this no-send page; no request is made to it. Different native browser messages or prompt styling do not by themselves establish a compatibility failure. Cached Chromium and Firefox can provide a local two-engine comparison, not Chrome-branded or deployed-site proof. If you test a real project instead, keep its actual URL, controls, configured destination and receiving evidence. Stop before any real submission without permission.

## Lesson 46 · Preserve the known-good comparison

The existing [regression starter and solution](../../../project/examples/README.md#lesson-46--repair-a-visible-focus-regression) are already runnable extractions of the original Northstar Studio example. Their `solution.html` is the original `known-good.html`; `starter.html` is the original `site.html`. Do not alter that reference or claim a new failure in an unrelated page. Follow the lesson's full sequence: click the plain heading; Tab through Enquiry and Email to Send enquiry; Shift+Tab back to Email; Tab back again. Compare the outline's appearance **and disappearance**. Keep the selector and outline offset, changing only `outline: none` to `outline: 3px solid #c24c00` in a practice copy. Record only what you observe. Do not submit the focus-only form. No new regression fixture is needed.

## Lesson 47 · Document the project that actually exists

Read [HANDOVER.md](HANDOVER.md) as the worked local example. It names exact content paths, keys, endpoints, commands, limits and the preview's local snapshot switch. The original template describes a different **Harbor Light** example: `https://harbor-light.example`, `main`, `.github/workflows/deploy.yml`, `.nvmrc`, `assets/js/config.js`, npm build/test and illustrative tag `v1.4.2`. None is automatically present in this static Cedar & Stone repo; do not invent them, install a build system, or copy an unverified tag into recovery commands. Keep `harbor-light.example` as a demonstration domain, not your release URL. Adapt the template to your actual files, roles, workflow and known-good version before calling a handover operational.

Other prerequisite lessons show different hosts: L41 Cloudflare Pages Direct Upload; L42 GitHub Pages branch publishing; L47 workflow-based publishing; L49 Netlify. They are **distinct examples**, not a sequence of required migrations. Record your established host and its approved procedure. This companion does not supply or execute a hosting workflow.

## Lesson 48 · Assemble the evidence, not a claim

Use [the index](evidence/index.md) and [checks](evidence/checks.md) to connect all eight stages to real files. The existing reference's enquiry is `contact.html`; the saved L48 example is `enquiry.html`. The preview adds two separately labelled in-memory candidates: `/link-starter/services.html` has an **intentionally seeded** secondary link to missing `contact.html`; `/intended/services.html` changes only that added link to `enquiry.html`. Click **Ask about a garden project**, observe the actual 404, preserve that failed row, then click the corresponding link in `/intended/` and check its destination and heading. The reference site itself has no observed broken link and remains untouched. This is controlled practice, not proof that the recording or your live site had a defect.

Ordinary estimator input 1 hour/standard is **$65.00**; 4 hours/rush is **$199.00**. Zero hours is invalid and must not retain a displayed quote after editing. Change card spacing to Compact, reload the same services URL and inspect `cedar-stone.preferences`: `{category, sort, spacing}`, no version field. To practise failure, load the catalogue then make the browser fail only `data/services.json` on Refresh; observe the actual status and retained list. Label any interception/offline control **simulation**; a simulated failure is not an API outage. No new fixture or live provider should be claimed.

The static reference has no build command, deployment run or published site. Mark those fields **not run/not configured**. Run only the commands actually provided, record the full commit and test conditions privately while working, and associate observations with that exact version. Do not try to embed a file's own future Git commit into the file: use an accompanying submission record after committing. The original rubric is 25/25/25/15/10, with suggested 70 plus acceptance conditions; a passing local score does not waive unverified acceptance conditions.

## Lesson 49 · Preview is not live recovery

The lesson uses a light/dark example with `site-preference`, version 1 and theme; it explicitly permits using the project's documented preference. Our existing site's actual choice is card spacing in `cedar-stone.preferences`. Keep that schema rather than adding a second invented theme. Set **only** that key's value to `{` in the local page's Console, reload and expect Comfortable with a usable control and repaired defaults. Then choose Compact and reload to verify persistence. Do not clear unrelated storage.

The preview's `/earlier/` is an immutable copy of the actual previously committed Cedar & Stone tree (the same bytes, including `contact.html`), not an invented old deployed release. `/intended/` is the separately labelled local path-adaptation/link-repair candidate. At `/main/`, the intended candidate is selected initially. The terminal prints both distinct content hashes; these are **local snapshot IDs, not Git commits or host deploy IDs**. First inspect `/earlier/` and establish whether its documented enquiry and preference journey is usable. Then, in the preview terminal only, type `earlier` and press Enter, reload `/main/`, check the printed hash and actual contact path. Use a new browser profile/context for the earlier-version test so deliberate malformed storage doesn't masquerade as an older-release defect. Complete the local-only enquiry and a preference change/reload. Type `intended`, reload main, verify its hash and repeat. No host, branch, tag or saved file changes.

Record **local switch rehearsal** only. A real Netlify exercise needs a distinct successful earlier deploy, authorized Publish Deploy, the actual earlier release at the main address, matching host identifiers, safe enquiry/receiving checks, a clean profile for preferences, restoration of the intended deploy and awareness of auto-publish risk. If unavailable or unsafe, leave **live recovery open**. Do not replace those missing observations with this preview, a screenshot, a fabricated release ID or another code patch when the existing fallback already passes.
