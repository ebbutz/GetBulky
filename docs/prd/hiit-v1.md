# PRD: HIIT tracking, v1 prototype

Status: v1 to v1.3 on staging, waiting for Berta's test in a real session (8 Dec 2026).
Approach: iterative. Ship the smallest useful version, test it in one session, then improve.

## 1. Problem
HIIT sessions are saved only as "Other workout" with date, minutes and km. Berta cannot see what she did (exercises, rounds, weights) or whether she spends more time working and less time resting.

## 2. Users and situations
One user (Berta), iPhone 7, iOS 15, Safari home-screen app.
- **Class**: a trainer decides the content. Logged afterwards.
- **Own HIIT** (called **Solo** in the app): Berta picks exercises, work time, rest time, rounds and a longer rest between rounds. Planned right before, run live in the gym.

## 3. Goals and success metric
- Every HIIT session is logged with type (class or own), duration and rounds.
- Own HIIT: share of time on exercises = work time / (work + rest time) is recorded per session. Success over time = this share goes up.

## 4. Non-goals (v1)
Reps, heart rate / watch, trends or charts for HIIT, editing a saved HIIT session, saved named plans, timer for classes, screen wake lock (not available on iOS 15).

## 5. User stories and acceptance criteria
| ID | Story | Acceptance criteria |
|----|-------|---------------------|
| GH-001 | As Berta, I log a HIIT class afterwards. | Picking HIIT shows date, duration, km, rounds (optional) and "It was a class" (checked by default). Saved entry shows "class · N rounds" in Recent activity. |
| GH-002 | As Berta, I plan my own HIIT right before I start. | "Plan my own intervals" shows work sec, rest sec, rounds, rest between rounds sec and an exercise list with optional kg. Prefilled from my last own HIIT of that type, else 40/20/4/60. Start is refused without a named exercise, with work or rounds ≤ 0, or a negative rest. |
| GH-003 | As Berta, the app runs my intervals. | 10 s get ready, then work → rest → … → rest between rounds, per round. Screen shows phase, countdown, round x of y, the exercise and kg, and during work what comes next. Rest screens are pink, work screens plum. Beeps at each phase change (2 for work, 1 for rest, 3 at the end) when the phone is not muted. The timer keeps correct time after locking the phone or reloading the app. |
| GH-004 | As Berta, I shorten a phase. | "Done, next" ends work early, "Skip rest" ends a rest early. Only the time that really passed counts. |
| GH-005 | As Berta, I stop early or cancel. | "Finish workout now" saves what was done so far. ✕ cancels and saves nothing; both ask first. |
| GH-007 | v1.1: As Berta, I give each round its own work and rest time. | Planner has one row per round: work, rest, rest after round (last round: end). + Add round copies the last row; ✕ removes it. |
| GH-008 | v1.1: As Berta, I pick exercises from a list. | Each exercise is a dropdown of HIIT exercises (starter list) plus "+ New exercise…", which adds the name to the list for next time. |
| GH-009 | v1.1: As Berta, I repeat or edit last time's HIIT. | HIIT card shows "Same as last time" (starts at once, with a summary line) and "Edit last time's plan" (opens the planner prefilled). |
| GH-010 | v1.1: As Berta, I open the details of an own HIIT. | Recent activity shows an Overview button for own HIIT: duration, rounds done of planned, work and rest time, % on exercises, exercises with kg, per round plan vs actual work and rest, and "Do this workout again". |
| GH-011 | v1.2: As Berta, I choose Class or Solo first. | Picking a HIIT type shows Class / Solo. Class shows date, duration and rounds and saves as a class. Solo shows the plan options and a link to log a solo workout without the timer. |
| GH-012 | v1.2: As Berta, I can start a new plan. | Solo offers "New plan" (empty planner, 4 rounds of 40/20 s, 60 s between rounds) next to "Same as last time" and "Edit last time's plan". |
| GH-013 | v1.2: As Berta, I see if I did everything as planned. | Overview of a solo workout says whether all rounds and exercises were done, counts exercises at full time, cut short (more than 2 s or 10% under plan) and not done, and compares work and rest time with the plan. Each round lists every exercise with actual / planned seconds and its rest. |
| GH-014 | v1.3: As Berta, I see at a glance that Class and Solo are choices. | Two separate outlined buttons with a one-line hint each; the chosen one is filled. |
| GH-015 | v1.3: As Berta, every exercise I use stays in my list. | Names from a finished solo workout are added to the exercise list; the list is sorted A–Z. |
| GH-016 | v1.3: As Berta, a round that went one way is one line. | When every exercise of a round has the same result (all full time, all cut short by the same seconds, or none done), the Overview shows one summary line instead of one per exercise. |
| GH-017 | v1.3: As Berta, the activity line says what I did. | Recent activity for a solo workout shows exercises done of planned and work and rest time, instead of a % of time. The Overview says "Of the time you trained, X% was work and Y% rest". |
| GH-006 | As Berta, I see how much I worked vs rested. | Own HIIT in Recent activity shows duration, full rounds done and "N% on exercises". |

## 6. User flow
Start → HIIT tile → either log a class (form) or Plan my own intervals → Start intervals → live timer → end → back to Start with the session in Recent activity.

## 7. Data
New in `db.oth` entries (all optional, old backups unchanged):
`cls: 1` (class), `rounds`, `own: 1`, `ws` (work sec), `bs` (rest sec), `rw`/`rb` (work/rest sec per round), `lg` (phase log `[kind, exercise, round, sec]`, kind w/r/R), `plan {ex:[{n, w?}], rd:[{work, rest, rr}]}` (v1 plans with one `work, rest, rounds, rr` still read). HIIT exercise names in `db.hx`.
A running own HIIT lives in `db.hl` so it survives a reload.

## 8. Technical notes
Same single `index.html`, ES5. HIIT-like types = names matching /hiit|interval/. Web Audio beeps are unlocked by the Start / Skip taps (iOS rule). Service worker cache bumped.

## 9. Risks and open questions
- iPhone may lock during a long rest: set Auto-Lock to Never while training, or the beeps stop until unlock (time stays correct).
- Beeps are silent when the mute switch is on.
- Is 10 s get ready right? Are beeps loud enough in the gym?
- Should CrossFit also get rounds / class?

## 10. Next iterations (after the test)
Trends for "% on exercises", editing a saved session, change kg during the workout, reps if needed later, watch / heart rate.
