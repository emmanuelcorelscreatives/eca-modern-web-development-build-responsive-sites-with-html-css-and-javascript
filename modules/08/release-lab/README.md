# Release preparation and evidence · lessons 41–43

These are **distinct tracks**, not a fictional common deployment:

- **L41:** Cloudflare Pages **Direct Upload** of prebuilt files and an earlier successful **production deployment ID** for rollback.
- **L42:** GitHub Pages **Deploy from a branch**, with reviewed branch and permitted root or `/docs` publishing folder.
- **L43:** inspect your actual public release; use the existing local typo exercise only to learn the method.

L47's workflow and L49's Netlify example are separate again. No host, account, remote, build pipeline, successful release or eligible rollback target is configured or executed here. Originals remain valid templates, not proof of deployment. A runnable local route is provided below; external steps remain manual and **not run**.

## Prerequisites and local route

Use Node.js 22+ for the preview and Python 3 (standard library) for L41 packaging. Start with either a Git checkout or the extracted **complete course materials ZIP**; the ZIP has no Git history. Keep `RESOURCE-MAP.json`, `project/site/`, and this lab in their original relative locations. With those tools already available, no installation or network is needed for the local exercise. The actual candidate subtree is [`project/site/`](../../../project/README.md). It has `index.html`, `services.html`, `about.html`, `contact.html`, assets, modules and synthetic `data/services.json`. There is **no build command** and no generated `dist/`. Do not assume the whole course repository is publishable or publish private evidence/test dependencies.

In this directory run `node preview.mjs`. Open the printed URL ending **`/practice-project/`**. The read-only preview binds only an OS-selected loopback port. Stop with Ctrl+C. It deliberately does **not** serve `/` or silently fall back to the home page, so a root-absolute path cannot look correct accidentally. This tests a project-prefix layout, not GitHub's real hosting behavior.

Run `node --test check.test.mjs` here for focused member-byte/path checks. These new checks do not repeat the integrated browser acceptance suite, perform manual accessibility review or establish release readiness.

## L41 · Prepare, inspect, distinguish identity

Choose the preparation command for your copy. Run it from this directory and use a **new output directory outside the course folder** that you own:

| Your copy | Command | What the record can identify |
| --- | --- | --- |
| Complete course materials ZIP, extracted without Git history | `python3 prepare-download.py /path/to/new-artifact-directory` | The unchanged shipped site, verified against the included `RESOURCE-MAP.json` file list and hashes. Git revision/tree are blank; the matching manifest is not a signature or deployment receipt. |
| Git checkout | `python3 prepare.py /path/to/new-artifact-directory` | HEAD/tree, working-tree status and exact member paths, sizes and hashes. Review any changes: a commit identifier alone does not describe uncommitted bytes. |

Both commands write `site-1.1.0.zip` and `artifact-record.json`; keep the record with your notes, **not** inside the candidate ZIP. Both verify the written archive and refuse to overwrite an existing output directory. The download command rejects missing, extra or modified site files; use a fresh full extraction if that check fails. It is for the supplied practice candidate, not for packaging edits to an unrelated site.

Expected: **12 static members**, with **index.html at the top level** and no enclosing `project/`, `site/` or `dist/`. Open the ZIP and compare its members to the record. No dependencies, notes or credentials belong in the archive. A second attempt at the same output directory should fail without changing it. Neither route builds the site, uploads it, or identifies a previous known-good release.

Worked adaptation of the original `release-runbook.txt`:

| Field | Local value or boundary |
| --- | --- |
| Host / project type | Cloudflare Pages / Direct Upload **instruction only** |
| Output folder / build | `project/site/` / none |
| Candidate label | `1.1.0` example label; not a deploy ID |
| Previous `1.0.0` | Example only; no known-good production release established |
| Candidate bytes | Your new ZIP plus exact manifest/hash |
| Public data source | `./data/services.json`, synthetic local catalogue, configured in `js/services.mjs` |
| Enquiry outcome | `contact.html`, client-only **Nothing was sent or saved** |
| Account/project/branch/permission/plan | Unverified; retain blank until authorized account inspection |
| Outgoing/new/rollback production deploy IDs | Unknown; never substitute Git SHA or local ZIP hash |
| Production baseline / upload / public retest | Not run |

Complete a private copy of the original runbook before any real release. Recheck current account limits and permissions, production environment, index/asset layout, outgoing successful **production** ID and recognizable home/navigation/enquiry baseline. The source mentions dashboard limits 1,000 files / 25 MiB each; our manifest can be compared with those historical figures, but neither current provider limits nor your plan was checked. If no previous successful release exists, arrange another recovery plan; do not label `1.0.0` known good. Later, an authorized operator must wait for deployment success, record its actual ID, visit the real address and repeat the baseline. Rollback selects that prior production ID (not a preview), retains both artifacts and repeats the same public checks. Static rollback cannot repair independent service/configuration failures. **None of those cloud operations is part of this local exercise.**

## L42 · Review the exact files, not an imagined deployment

Copy the original quality checklist outside the publishing folder and use [quality-inputs.md](quality-inputs.md). Record date, browser/version, printed local URL, reviewed full Git commit, release label and actual observations. Mark each PASS / FAIL / UNVERIFIED; required missing evidence means BLOCKED. A clean `git status --short`, `git branch --show-current` and `git rev-parse HEAD` are useful identity checks, not deployment evidence.

A downloaded ZIP can run the local prefix rehearsal, but has no Git branch or revision to record. Leave those identity fields blank for that rehearsal; do not initialize Git just to supply a made-up release identity.

**Real prerequisite gap:** current `project/site/` is nested. GitHub Pages branch publishing permits a chosen branch's **root or `/docs`**, not an arbitrary `/project/site` setting. Do not select the root of this whole course repository and expect this subtree to become the home page. Before an authorized branch deployment, the project owner must prepare a separate reviewed publishing layout/branch/repository with these static files at its root or `/docs`, preserve a byte manifest and repeat checks against that exact revision. This companion does not change branches, add a workflow, copy files into shared paths or push. The local prefix route is necessary path practice but does not solve that missing configuration.

After an authorized owner has that layout, the original Settings → Pages → Deploy from a branch procedure applies. Record actual remote, branch, publishing folder, matching deployment-run commit/result and then Visit site's real URL. Check home → services → enquiry, listings, assets, Network and Console at the public prefix. Successful deployment and successful browser visit are separate evidence. Until then retain **simulation—publication not verified** and leave public URL/run fields empty. Required manual keyboard, zoom, content and Lighthouse checks are still open even if local automated checks pass.

## L43 · Reuse the exact local typo exercise

From repository root run `node project/server.mjs examples`. Open `/release-links/starter.html` at its printed origin. Do **not** repair first. In Network enable Preserve log and Disable cache, clear requests, then choose **Services**. Expected local document request ends `/release-links/service.html`, response **404**. Compare to actual existing `services.html` before diagnosing the singular/plural mismatch.

Exercise: in your practice copy change only the Services href from `./service.html` to `./services.html`. Existing `/release-links/index.html` is the worked corrected page, and `/release-links/services.html` the destination. Check both successful document response **and Services heading**. Use Home to return, reload, repeat; use Tab then Enter as well. The destination's Home link returns to the corrected index, not the seeded starter. Directly request singular `service.html` again: the local negative remains missing; repaired navigation avoids it. Existing examples and prior valid test evidence are unchanged, not rerun or relabelled new.

Use the original release-review worksheet separately for **local exercise** and **public release**. Public starting URL/version/base path, actual requested URL/status/content, positive journey, old negative URL, observation, diagnosis, justified action, republished version, public retest and possible recovery must come from real evidence. The public negative could be 404, redirect or home fallback; don't copy the local result into that row. If the public journey already works, record that instead of inventing a defect. For public forms never send into an inbox without an approved safe destination; for listings distinguish a labelled fixture from an actual live response. No public or delivery claim is supplied here.
