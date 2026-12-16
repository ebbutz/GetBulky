# GetBulky colour palette

The single source of truth for GetBulky's colours. Update this file whenever the palette changes.

- **Status:** approved by Berta on 2 December 2026, including the contrast fixes. It's applied to the Sketch Color Variables (`GetBulky/*`) and to `index.html` (Gym mode redesign).
- **Sketch:** the "GetBulky" document. The page "Editable screens" uses these variables.

![Palette](palette.svg)

## Brand

| Name | Hex | Used for | Sketch variable |
|---|---|---|---|
| Primary (Plum) | `#6B2D7B` | Buttons, links, running timer, active tab | `GetBulky/Primary` |
| Primary dark | `#4A1D56` | Header, pressed states | `GetBulky/Primary dark` |
| Secondary (Berry) | `#D5367B` | Highlights | `GetBulky/Secondary` |
| Accent (Bordeaux) | `#7A1E3A` | Main muscles in the body diagram | `GetBulky/Accent` |
| Blush | `#E9A6C4` | Helper muscles in the body diagram | `GetBulky/Blush` |

## Neutrals

| Name | Hex | Used for | Sketch variable |
|---|---|---|---|
| Background | `#FBF5F8` | Page background, inputs | `GetBulky/Background` |
| Card | `#FFFFFF` | Cards, tab bar | `GetBulky/Card` |
| Line | `#EADCE6` | Borders, dividers, untrained muscles | `GetBulky/Line` |
| Muted | `#7E6B84` | Secondary text, labels, idle timer | `GetBulky/Muted` |
| Ink | `#2B1631` | Main text | `GetBulky/Ink` |

## Status

| Name | Hex | Used for | Tint | Sketch variable |
|---|---|---|---|---|
| Success (Berry) | `#D5367B` | Records, "Set logged" toast, break-over timer (shown with ✓) | `#FCE4EF` | `GetBulky/Success`, `GetBulky/Tint/Success` |
| Warning (Apricot) | `#E8875F` | Stalls, missed targets. Text on it is Ink, never white. | `#FDEBE3` | `GetBulky/Warning`, `GetBulky/Tint/Warning` |
| Error (Crimson) | `#A3123A` | Errors | `#F8DDE4` | `GetBulky/Error`, `GetBulky/Tint/Error` |
| Info (Lavender) | `#8C7BB8` | Information. Text on it is Ink, never white. | `#EDE8F6` | `GetBulky/Info`, `GetBulky/Tint/Info` |

## Gym mode screens

Each training phase has its own background so you can tell at a glance where you are.

| Screen | Background | Text |
|---|---|---|
| Log set (active) | Primary dark `#4A1D56` | White, Blush labels |
| Rest (timer running) | Background `#FBF5F8`, white cards | Ink, Muted labels, timer and bar in Primary |
| Rest done (Ready) | Success `#D5367B` | White |

## Contrast (WCAG AA)

Normal text needs 4.5:1. Large text (the 56 px bold timer) needs 3:1.

| Pair | Ratio | Result |
|---|---|---|
| White on Primary (buttons) | 9.18 | ✅ Pass |
| White on Primary dark (header) | 13.11 | ✅ Pass |
| White on Accent | 10.12 | ✅ Pass |
| White on Error | 7.76 | ✅ Pass |
| White on Success ("Set logged" toast) | 4.52 | ✅ Pass |
| Ink on Background | 15.47 | ✅ Pass |
| Muted text on Card | 4.86 | ✅ Pass |
| Muted text on Background | 4.51 | ✅ Pass |
| Ink on Warning | 6.39 | ✅ Pass |
| Ink on Info | 4.47 | ✅ Pass for large or bold text only, so use Info mainly for icons and borders |
| Primary timer on Card (large) | 9.18 | ✅ Pass |
| Success timer on Card (large) | 4.52 | ✅ Pass |
| Muted timer on Card (large) | 4.86 | ✅ Pass |

**Rule:** never put white text on Warning (2.60:1) or Info (3.72:1).

## Change log

- **2026-12-16:** Rest screen made light (Background, white cards, Primary timer) so it differs from the dark log-set screen. Berta picked this as "V1 Light rest" from three Sketch versions.

- **2026-12-02:** Contrast fixes approved. Berry (Success and Secondary) changed from `#D63A7E` to `#D5367B`, Muted from `#8A7690` to `#7E6B84`, and text on Warning and Info is now Ink.

- **2026-12-02:** Plum palette approved and applied in Sketch. It replaces the original blue palette (Accent `#2455d6`, Header `#1d3557`, Success `#1f8a4c`, Warning `#b45309`).
