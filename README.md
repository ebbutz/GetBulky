# Gym Log

A small offline-capable web app to log gym trainings: training types, exercise types with break times, weight / reps / sets, an automatic break timer, and progress over time. It also logs other workouts, including HIIT classes and own HIIT interval workouts with a live timer.

- Plain HTML, CSS and JavaScript, no build step, no dependencies
- Data stays in the browser (`localStorage`); backup and restore via the Setup tab
- Written for older browsers (tested target: iOS 15 Safari on iPhone 7)

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy on GitHub Pages (free)
The workflow `.github/workflows/deploy.yml` publishes both branches to the `gh-pages` branch on every push:
- `main` at `https://<your-user>.github.io/<repo>/` (the real app)
- `staging` at `https://<your-user>.github.io/<repo>/staging/` (test copy, orange STAGING tag, own data)

Setup once: Settings > Pages > Source: "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.
Open each URL on your phone, then Share > Add to Home Screen.

## Workflow
feature branch → PR into `staging` → test on the phone at `/staging/` → PR `staging` into `main`.
Staging keeps its data under its own key (`gymlog.staging`); import a backup there to test with real data.

## Data model
- `ex`: exercise types `{id, name, rest, sides}` (rest = break in seconds, sides = track left and right separately, lower = a lower weight is better (e.g. assisted pull-up), rounds and reps = recommended, as text like `3` and `8–12`)
- `tr`: training types `{id, name, ex: [exerciseIds]}`
- `wt`: workout types `{id, name}` (e.g. Build muscle, CrossFit); every training has a `wt`
- `wu`: warm-up types `{id, name}`
- `oth`: other workouts `{id, wt, name, start, min, km?}` (`min` is optional). HIIT entries can also have `cls: 1` (a class), `rounds`, and for an own interval workout `own: 1`, `ws`/`bs` (work/rest seconds), `rw`/`rb` (work/rest seconds per round), `lg` (phase log `[kind, exercise, round, sec]`) and `plan: {ex: [{n, w?}], rd: [{work, rest, rr}]}` (`rr` = rest after the round). Older plans have one `work, rest, rounds, rr` for all rounds.
- `hx`: HIIT exercise names for the planner dropdown (sorted A–Z; names from finished solo workouts are added)
- `hl`: the own HIIT workout that is running right now (kept so the timer survives a reload), otherwise empty
- `ses`: sessions `{start, end, runs: [{exercise, start, end, rest, sets: [{n, w, r, l?, wl?, t}]}]}`

For exercises with `sides`, `r` is reps on the right, `l` reps on the left, and `wl` the left weight if it differs from `w`.

A session also has `wtName` (its workout type) and can have `warmups: [{id, wu, name, sec, km?}]` (`sec` = duration in seconds; older entries have `min`).

The date of the last "Copy backup" is kept on the device only (`localStorage` key `gymlog.lastcopy`), not in the backup text.


After finishing a Build muscle training the summary opens on the "Trends" tab; in Recent activity the "Overview" button opens it on the "Overview" tab. Both tabs are always one tap apart. Trends compare the last 3 trainings of each exercise, split into weight and volume. It is calculated from the stored sessions; nothing extra is saved.

## HIIT
Workout types whose name contains "HIIT" or "interval" get extra options on the Start tab:
- First choose **Class** or **Solo**.
- **Class**: logged afterwards with date, duration and optional rounds.
- **Solo**: exercises from a dropdown (optional kg) and one row per round with work, rest and rest after the round. "Same as last time" starts the last plan at once, "Edit last time's plan" opens it prefilled, "New plan" starts empty. A solo workout can also be logged afterwards without the timer.
- **Live timer**: 10 s get ready, then work / rest / rest between rounds with beeps (silent when the phone is muted). "Done, next" and "Skip rest" end a phase early; only the time that really passed counts. iOS 15 cannot keep the screen on, so set Auto-Lock to Never.
- Recent activity shows a solo workout as exercises done of planned plus work and rest time.
- **Overview** in Recent activity: whether all rounds and exercises were done, exercises at full time / cut short / not done, work and rest vs plan, actual vs planned seconds per exercise and round (one line for a round where all exercises went the same way), "Do this workout again".

Requirements: [docs/prd/hiit-v1.md](docs/prd/hiit-v1.md).
