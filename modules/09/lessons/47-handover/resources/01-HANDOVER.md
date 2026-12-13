Modern Web Development: Build Responsive Sites with HTML, CSS and JavaScript — Lesson 47: Handover
Resource: HANDOVER.md
Purpose: A complete adaptable handover template covering ownership, routine updates, configuration, limits, confidential values, and previous-release recovery.

# Site Handover

Document owner: [role or team]
Last reviewed: [YYYY-MM-DD]
Status: [Draft or Active]

## Start here

- Production site: [production address]
- Repository: [repository address or repository name]
- Production branch: `main`
- Hosting service: [hosting service]
- Deployment workflow: `.github/workflows/deploy.yml`
- Deployment trigger: merge to `main`
- Runtime version: use `.nvmrc`

Replace every bracketed placeholder before marking this document Active.

## Ownership

| Area | Owner | Contact route |
| --- | --- | --- |
| Content approval | [role or team] | [stable contact route] |
| Repository and releases | [role or team] | [stable contact route] |
| Domain management | [role or team] | [stable contact route] |
| Deployment recovery decision | [role or team] | [stable contact route] |
| Confidential-value administration | [role or team] | [stable contact route] |

Do not record passwords, tokens, recovery codes, private keys, personal phone numbers, or other confidential values in this file.

## Project map

| Purpose | Source of truth |
| --- | --- |
| Home-page copy | `index.html` |
| Service-page copy | `services.html` |
| Contact-page copy | `contact.html` |
| Service records | `data/services.json` |
| Images | `assets/images` |
| Styles | `assets/css/styles.css` |
| Browser behavior | `assets/js` |
| Public browser settings | `assets/js/config.js` |
| Automated checks | `tests` |
| Package commands | `package.json` |
| Runtime version | `.nvmrc` |
| Deployment behavior | `.github/workflows/deploy.yml` |

Adapt this table to the repository's actual files. Remove rows that do not apply.

## Routine update route

1. Update the local `main` branch.
2. Create a short-lived branch for the requested change.
3. Change only the relevant source files.
4. Review the changed files and remove accidental edits.
5. Run the required commands listed below.
6. Open a pull request into `main`.
7. Obtain the required content or technical approval.
8. Merge only after required checks pass.
9. Verify the changed content at the production address.
10. Update this handover in the same pull request if an operating instruction changed.

## Required local commands

Confirm these commands against `package.json` before activating this document.

```text
npm ci
npm test
npm run build
```

Expected runtime: use the version recorded in `.nvmrc`.

## Common content updates

### Update a service

Source: `data/services.json`

Fields that may contain visible content:

- `name`
- `summary`
- `category`
- `priceFrom`

Treat `id` as a stable identifier. Do not change it only to rewrite visible wording. Preserve the existing data shape, run the required checks, and inspect the service listing after deployment.

### Update an image

1. Add the prepared image to `assets/images`.
2. Update the exact filename reference in the relevant page or data file.
3. Review the image's text alternative in context.
4. Confirm that the old file is not still referenced before deleting it.
5. Run the required checks and inspect the affected page at narrow and wide widths.

### Update contact information

Review every source that repeats the information. Current locations:

- `index.html`
- `contact.html`
- [add any structured data or footer component]

Search the repository for the old value before completing the change.

## Configuration inventory

| Setting | Purpose | Source | Visibility | Change owner | Check after change |
| --- | --- | --- | --- | --- | --- |
| Service address | Selects the listing data source | `assets/js/config.js` | Public | [owner] | Listing load, empty state, failure state |
| Fixture location | Provides labeled test fallback data | `assets/js/config.js` | Public | [owner] | Fixture fallback |
| Request timeout | Limits how long a listing request remains active | `assets/js/config.js` | Public | [owner] | Slow-response behavior |
| Production branch | Selects changes eligible for deployment | `.github/workflows/deploy.yml` | Public | [owner] | Workflow trigger |
| Build output | Selects the directory published by the workflow | `vite.config.js` and `.github/workflows/deploy.yml` | Public | [owner] | Build and deployed pages |
| Domain configuration | Connects the public domain to the host | [administration location] | Restricted administration | [owner] | Domain and secure connection |

Keep actual configuration values in their source files. Do not duplicate them here unless a value is intentionally part of the operating instruction.

## Confidential values

Current custom deployment secrets: [none or list names only]

For every confidential value, record only:

- Secret name
- Purpose
- Owning role
- Administration location
- Rotation or replacement route
- Services affected by rotation

For GitHub Actions, repository secrets are administered through `Settings`, `Secrets and variables`, then `Actions`.

Never place a confidential value in:

- `HANDOVER.md`
- `.env.example`
- Source files delivered to the browser
- Issues or pull-request descriptions
- Commit messages
- Screenshots
- Test fixtures

If a confidential value is exposed, follow the service owner's revocation and replacement process. Removing the text from a later commit does not by itself make the exposed value safe again.

## Known limits and open issues

| Item | Type | Status | User impact | Workaround or response | Owner | Reviewed |
| --- | --- | --- | --- | --- | --- | --- |
| Content changes require a repository update | Limitation | Accepted | A non-technical editor cannot publish directly | Route requests through the content owner | [owner] | [YYYY-MM-DD] |
| Saved preferences are browser-local | Limitation | Accepted | A preference does not follow a person to another browser or device | Set the preference again in the new browser | [owner] | [YYYY-MM-DD] |
| Production enquiry delivery requires a server-side service | Limitation | [status] | [state the actual impact] | [state the approved route] | [owner] | [YYYY-MM-DD] |

Release-blocking defects: [none known as of YYYY-MM-DD, or link to the active issue]

For every new issue, record its status, impact, workaround, owner, and review date. Do not leave the section blank.

## Previous-release recovery

### Use this procedure when

Use recovery when the deployed release causes a serious user-facing or operational problem and a previously verified release is safer than diagnosing the problem in production.

Recovery decision owner: [role or team]

Release history location: GitHub Releases and tags

Previous known-good release: [confirm the actual tag during the incident]

The commands below use `v1.4.2` only as an example. Replace it with the confirmed known-good tag and use a matching recovery branch name.

### Before changing files

1. Record the incident and the affected production address.
2. Obtain recovery authorization.
3. Confirm the known-good release tag.
4. Commit, stash, or otherwise preserve unrelated local work.
5. Do not force-push `main` or move an existing release tag.

### Create the recovery change

```text
git switch main
git pull --ff-only
git status --short
```

Continue only if the working tree is clean.

```text
git switch -c recovery/v1.4.2
git restore --source=v1.4.2 --staged --worktree -- .github/workflows/deploy.yml index.html services.html contact.html assets data package.json package-lock.json vite.config.js
git diff --cached --stat
```

Adjust the restored path list to match the actual deployed source. Deliberately exclude current operating documents unless they also need to be restored.

### Verify the recovery change

```text
npm ci
npm test
npm run build
```

If a required command fails, stop. Do not push or merge an unverified recovery change.

### Submit the recovery change

```text
git commit -m "Restore site files from v1.4.2"
git push -u origin recovery/v1.4.2
```

1. Open a pull request from `recovery/v1.4.2` into `main`.
2. Explain the incident and identify the restored tag.
3. Obtain the required approval.
4. Merge only after required checks pass.
5. Monitor `.github/workflows/deploy.yml`.
6. Do not delete or move the original release tag.

### Post-restore check

- [ ] Open the home page.
- [ ] Open the services page.
- [ ] Open the contact page.
- [ ] Follow the main navigation.
- [ ] Check the service listing.
- [ ] Check the labeled fixture fallback where applicable.
- [ ] Complete the critical enquiry journey.
- [ ] Confirm the live content matches the restored release.
- [ ] Record the restored version and completion time in the incident record.
- [ ] Create a follow-up issue for the faulty release.

If the hosting provider has a separate emergency rollback control, document its exact location and authorization requirement here. Also document how the repository will be returned to the same state as the live site.

## Handover self-check

- [ ] The production address is correct.
- [ ] The production branch is correct.
- [ ] The deployment workflow path is correct.
- [ ] Every owner has a stable contact route.
- [ ] Common updates point to exact files.
- [ ] Commands match `package.json`.
- [ ] The runtime instruction points to the correct version file.
- [ ] Public configuration is distinguished from confidential values.
- [ ] No confidential value appears in this document.
- [ ] Known limits include impact and workaround information.
- [ ] The previous known-good release can be identified.
- [ ] Recovery creates a reviewed change rather than rewriting `main`.
- [ ] Post-restore checks cover the critical journey.
- [ ] No `TODO`, `TBD`, `replace`, or angle-bracket placeholder remains.
- [ ] The last-reviewed date reflects a complete review.

Verified course plan date: 2026-11-03