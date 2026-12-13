# Local portfolio practice handover

**Status:** local reference, not a production handover. Review the version and exact working paths alongside this file. No hosting owner, publish approval, private credential or production release is configured. The learner maintains their practice copy; live ownership/authorization must be assigned in a real site's own document before operations.

| Concern | Actual source / behavior |
| --- | --- |
| Stable source site | [`project/site/`](../../../project/site/), unchanged by this lab. Copy in index/services/about/contact.html; styles in assets/styles.css; scripts in js. |
| Data | [`site/data/services.json`](../../../project/site/data/services.json), synthetic catalogue; unique id, name, category and summary. There is no priceFrom or live availability claim. |
| Local preview and candidate | [`preview.mjs`](preview.mjs); local snapshots copied into memory at startup. The separate link example adapts contact.html to enquiry.html and changes a secondary link; it does not rename the source. |
| Preferences | [`catalogue.mjs`](../../../project/site/js/catalogue.mjs): cedar-stone.preferences, category all/care/planning, sort source/name, spacing comfortable/compact. No secret or enquiry field saved. Same origin includes port. |
| Enquiry | [`enquiry.mjs`](../../../project/site/js/enquiry.mjs), no receiving endpoint, preventDefault and honest local check. Nothing sent; no inbox evidence possible. |
| Browser configuration | Relative `./data/services.json`; no config.js, timeout setting, domain setting, token or deployment secret. |
| Runtime/commands | Node22+; `node preview.mjs` and `node --test check.test.mjs` in this lab. No install/build required. Old integrated project has its own package commands; do not infer a new build or .nvmrc. |
| Recovery control | Console stdin of this local preview: earlier/intended. No host deployment controls; snapshots are read-only memory. Wrong selection throws without changing the current snapshot. |

Routine changes: preserve a clean version, edit only the relevant source or a separate practice copy, review its diff, check exact paths/behavior and update affected instructions. Do not overwrite valid originals or change source keys to fit example wording. The new Riverside comparison's contact page is an editorial destination only; use the separate source-site journey for form behavior.

Known limits: local synthetic data, client-side no-send form, browser-local preferences, no production approval or deployment. The original source has only one historical site version, so the candidate here is not a second verified historical deploy. Local snapshot IDs identify content, not deployment history. New references must retain the relative location of the shared project/site tree if packaged separately.

Recovery rehearsal: keep the server running; record printed snapshot IDs; inspect earlier preview first; type earlier to select it for /main/; reload main and confirm its header/hash/contact route; use a clean browser context; check local enquiry and change/reload preference. Then select intended and repeat against enquiry.html. Changes do not clear browser storage. Record addresses, snapshot IDs, actions, expected and observed outcomes. None establishes host/live rollback. If using a real host, use its actual authorization, release IDs, main address, publishing procedure and receiving-service evidence as the original worksheet requires. Never force-push or move tags for this exercise.
