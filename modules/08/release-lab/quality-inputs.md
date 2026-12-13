# Concrete review inputs — local candidate, not a prefilled PASS

Start at the printed `/practice-project/` URL. Use the original L42 quality checklist and L43 release-review form; write observations only after performing each check. These expectations belong to **Cedar & Stone**; do not use L38's website-page costs or acknowledgement as this site's rules.

| Area | Exercise and expected result |
| --- | --- |
| Navigation | Home heading **Garden care for everyday spaces**; **Explore garden services** reaches `services.html`, heading **Garden services**; **Practise an enquiry** reaches `contact.html`, heading **Enquire about garden care**. Follow About and header navigation, check image rendering and reload each destination. Footer is plain text, not an invented link. Paths should stay under `/practice-project/`. |
| Required field | On contact, **Check enquiry** empty: four errors, focus Name, status **Correct 4 fields marked with an error.** Labels/help must remain attached. |
| Invalid/corrected | Synthetic Name **Maya**, Email **not-an-email**, Service **Garden planning**, Project summary **Please help plan a small garden.** Email should fail. Change only email to **maya@example.com**; error should clear, other values retained. Submit: **Enquiry checked locally. Nothing was sent or saved.** No POST, no acknowledgement from `/enquiries`. Reload: no stale success. |
| Normal quote | Services: 1 hour / Standard → **$65.00 USD**. $25 booking plus $40 labour. |
| Exact boundary | 4 hours / Standard → **$169.00 USD**: labour $160, 10% labour discount $16, plus $25 booking. With Rush → **$199.00 USD**. Boundary is 4, not the L25 unit threshold or L38 page count. |
| Invalid quote | Edit Hours to 0 after a valid quote. Previous total clears; native min constraint prevents a plausible new amount. Fractional/out-of-range values are invalid too. Do not weaken the expected rule. |
| Populated listing | `data/services.json` is synthetic: Garden planning, Seasonal maintenance, Planting support. Source text must stay visible. |
| Loading/empty/failure/malformed | Keep page and Network visible. On a private local preview only, use an available interception tool to delay/fail that JSON request or return `{services:[]}` / an invalid record. No control exists on this static page to choose those responses. If you cannot trigger a state, mark it UNVERIFIED; no code patch or fake API outage is needed. Empty completion must differ from pending/error; on refresh failure the last usable list should remain. Record exact fixture/interception method separately from live observations. |
| Keyboard | From top: Tab/Shift+Tab through skip link, menu where present, nav, quote and form. Enter/Space open/close menu at narrow width, Escape returns focus. Check order, visible focus, reachability and connected labels. Manual observation still required. |
| Zoom and width | Increase actual browser zoom, separately narrow viewport, read labels/help and complete journey. CSS viewport resizing alone is not zoom acceptance. Record values and any overlap. |
| Performance | In Chrome DevTools with Disable cache, reload and inspect actual document/assets/data requests; run Lighthouse if available. Record date, conditions, page, actual report and concrete findings. No score, latency or transferred bytes are invented here. |

Release decision for the supplied local-only exercise: **BLOCKED for publication** until required checks, reviewed publishing layout, actual hosting permissions/deployment and fresh public journey are established. Cached headless tests are useful targeted evidence, not manual accessibility or full release sign-off. Do not put personal details, secrets or private reports into the static artifact.
