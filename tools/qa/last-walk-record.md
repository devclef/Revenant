# Last walk on Production (issue #727)

**Status: NOT RUN.** This record is a template. The walk has not run against https://revenant.devclef.se yet. Fill each result from the saved output of the run. Do not write a result from memory or from an expected outcome.

Never record a passkey, a backup key, letter text or an answer in this file. Record only the ids, sizes, motion settings, results and screenshot names.

## Production build

- Source: `GET https://revenant.devclef.se/api/health`, read 2026-12-03T15:14:22Z (UTC)
- Commit SHA of the code that was walked: `63e4f7abbeae3f1d571dae5c6a854b5299578303`
- Version reported by `/api/health`: `ok` status, version `63e4f7abbeae3f1d571dae5c6a854b5299578303`
- Image: not returned by `/api/health` (the endpoint returns only `status` and `version`). The image is `ghcr.io/devclef/revenant`; its tag is not recorded here.

## Run header

- Date and time of the run (UTC): 2026-12-03T15:14:22Z (health read; the walks follow)
- Origin: https://revenant.devclef.se
- Journey_Check command, first pass: `node tools/qa/journey-check.mjs --url https://revenant.devclef.se --no-issue --reveal --require J1,J2,J3,J4,J5,J6,J7,J8,J9,J10,J11,J12,J13,J14,Q1.2`
- Journey_Check command, second pass: `node tools/qa/journey-check.mjs --url https://revenant.devclef.se --no-issue --require J11,J12,J14 --reduced-motion --no-js-shot`
- Layout_Check sizes: 1440x900 and 390x844

## Client_Limits pacing plan

The walk stays within the per-client limits on the demo seal route, the letter route and the openings route. Each limit is checked by the server, so the walk paces its own requests.

- Demo seals: 10 per 10 minutes
- Demo seals: 50 per 24 hours
- Openings: 30 per 10 minutes

A Limited_Response caused by the walk's own pace is re-run after the window and recorded, not counted as a Blocker.

## Letter sealed by J13

- Real letter id sealed by J13: (empty until the run)
- The letter link is https://revenant.devclef.se/l/<letter id above>. No key is recorded here.

## Blocker count

- Blockers from the first pass: (empty until the run)
- Blockers from the second pass: (empty until the run)
- Total blockers: (empty until the run)

## Steps

Each step lists its route, its sizes, its motion setting, its result and the name of its screenshot. A result is one of PASS, FAIL or note, copied from the saved line of the run.

### J1 figures-api

- Route: `/api/figures`
- Size: not applicable
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J2 persona-reveal

- Route: `/demo/personas/us-maya` and `/demo/personas/eu-tomas`
- Size: (empty until the run)
- Motion: (empty until the run)
- Result:
- Screenshot:

### J3 live-picker

- Route: `/demo/live`
- Size: (empty until the run)
- Motion: (empty until the run)
- Result:
- Screenshot:

### J4 assets

- Route: `/icon.svg` and `/opengraph-image`
- Size: not applicable
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J5 scroll-width

- Route: `/`, `/demo`, `/demo/live`, `/how-it-is-sealed`, and the first Stage of both persona pages
- Size: five Evidence_Sizes (see the check output)
- Motion: (empty until the run)
- Result:
- Screenshot:

### J6 phone

- Route: `/`, both persona pages and `/demo/live`
- Size: 390x844 and 360x640
- Motion: (empty until the run)
- Result:
- Screenshot:

### J7 retired-phrases

- Route: every page opened by the walk
- Size: (empty until the run)
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J8 fonts

- Route: every page opened by the walk
- Size: (empty until the run)
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J9 live-walk

- Route: `/demo/live`, the Write step and the Press the seal step
- Size: 1440x900 and 390x844
- Motion: (empty until the run)
- Result:
- Screenshot:

### J10 persona-hash

- Route: `/api/letters/<letter_id>` for each persona in `content/personas/personas.json`
- Size: not applicable
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J11 last-walk (first pass)

- Route: `/demo/live`, then the letter link in a fresh context
- Size: 1440x900
- Motion: (empty until the run)
- Result:
- Screenshot:

### J12 last-walk backup key (first pass)

- Route: `/demo/live`, then the letter link in a fresh context
- Size: 1440x900
- Motion: (empty until the run)
- Result:
- Screenshot:

### J13 seal-real

- Route: `/seal`, then the Keep step
- Size: 1440x900
- Motion: (empty until the run)
- Result:
- Screenshot:
- Letter id: (empty until the run)

### J14 readme-walk (first pass)

- Route: the README "Quick walk-through for judges", for us-maya, eu-tomas and us-priya
- Size: 1440x900 and 390x844
- Motion: (empty until the run)
- Result:
- Screenshot:

### Q1.2 landing-seal

- Route: `/`
- Size: not applicable (fetch only)
- Motion: not applicable
- Result:
- Screenshot: not applicable

### J11 last-walk (second pass, reduced motion)

- Route: `/demo/live`, then the letter link in a fresh context
- Size: 1440x900
- Motion: reduced motion
- Result:
- Screenshot:

### J12 last-walk backup key (second pass, reduced motion)

- Route: `/demo/live`, then the letter link in a fresh context
- Size: 1440x900
- Motion: reduced motion
- Result:
- Screenshot:

### J14 readme-walk (second pass, reduced motion)

- Route: the README "Quick walk-through for judges", for us-maya, eu-tomas and us-priya
- Size: 1440x900 and 390x844
- Motion: reduced motion
- Result:
- Screenshot:
