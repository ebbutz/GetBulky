# PRD: HIIT tracking, v1 prototype

Status: v1 built on staging, waiting for Berta's test in a real session (8 Dec 2026).
Approach: iterative. Ship the smallest useful version, test it in one session, then improve.

## 1. Problem
HIIT sessions are saved only as "Other workout" with date, minutes and km. Berta cannot see what she did (exercises, rounds, weights) or whether she spends more time working and less time resting.

## 2. Users and situations
One user (Berta), iPhone 7, iOS 15, Safari home-screen app.
- **Class**: a trainer decides the content. Logged afterwards.
- **Own HIIT**: Berta picks exercises, work time, rest time, rounds and a longer rest between rounds. Planned right before, run live in the gym.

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
| GH-006 | As Berta, I see how much I worked vs rested. | Own HIIT in Recent activity shows duration, full rounds done and "N% on exercises". |

## 6. User flow
Start → HIIT tile → either log a class (form) or Plan my own intervals → Start intervals → live timer → end → back to Start with the session in Recent activity.

## 7. Data
New in `db.oth` entries (all optional, old backups unchanged):
`cls: 1` (class), `rounds`, `own: 1`, `ws` (work sec), `bs` (rest sec), `plan {ex:[{n, w?}], work, rest, rounds, rr}`.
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
