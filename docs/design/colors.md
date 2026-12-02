# GetBulky colour palette

The single source of truth for GetBulky's colours. Update this file whenever the palette changes.

- **Status:** approved by Berta on 2 December 2026. It's applied to the Sketch Color Variables (`GetBulky/*`) but **not yet in `index.html`**.
- **Sketch:** the "GetBulky" document. The page "Editable screens" uses these variables.

![Palette](palette.svg)

## Brand

| Name | Hex | Used for | Sketch variable |
|---|---|---|---|
| Primary (Plum) | `#6B2D7B` | Buttons, links, running timer, active tab | `GetBulky/Primary` |
| Primary dark | `#4A1D56` | Header, pressed states | `GetBulky/Primary dark` |
| Secondary (Berry) | `#D63A7E` | Highlights | `GetBulky/Secondary` |
| Accent (Bordeaux) | `#7A1E3A` | Main muscles in the body diagram | `GetBulky/Accent` |
| Blush | `#E9A6C4` | Helper muscles in the body diagram | `GetBulky/Blush` |

## Neutrals

| Name | Hex | Used for | Sketch variable |
|---|---|---|---|
| Background | `#FBF5F8` | Page background, inputs | `GetBulky/Background` |
| Card | `#FFFFFF` | Cards, tab bar | `GetBulky/Card` |
| Line | `#EADCE6` | Borders, dividers, untrained muscles | `GetBulky/Line` |
| Muted | `#8A7690` | Secondary text, labels, idle timer | `GetBulky/Muted` |
| Ink | `#2B1631` | Main text | `GetBulky/Ink` |

## Status

| Name | Hex | Used for | Tint | Sketch variable |
|---|---|---|---|---|
| Success (Berry) | `#D63A7E` | Records, "Set logged" toast, break-over timer (shown with ✓) | `#FCE4EF` | `GetBulky/Success`, `GetBulky/Tint/Success` |
| Warning (Apricot) | `#E8875F` | Stalls, missed targets | `#FDEBE3` | `GetBulky/Warning`, `GetBulky/Tint/Warning` |
| Error (Crimson) | `#A3123A` | Errors | `#F8DDE4` | `GetBulky/Error`, `GetBulky/Tint/Error` |
| Info (Lavender) | `#8C7BB8` | Information | `#EDE8F6` | `GetBulky/Info`, `GetBulky/Tint/Info` |

## Contrast (WCAG AA)

Normal text needs 4.5:1. Large text (the 56 px bold timer) needs 3:1.

| Pair | Ratio | Result |
|---|---|---|
| White on Primary (buttons) | 9.18 | ✅ Pass |
| White on Primary dark (header) | 13.11 | ✅ Pass |
| White on Accent | 10.12 | ✅ Pass |
| White on Error | 7.76 | ✅ Pass |
| Ink on Background | 15.47 | ✅ Pass |
| Primary timer on Card (large) | 9.18 | ✅ Pass |
| Success timer on Card (large) | 4.41 | ✅ Pass |
| Muted timer on Card (large) | 4.14 | ✅ Pass |
| White on Success ("Set logged" toast) | 4.41 | ❌ Fail |
| Muted text on Card | 4.14 | ❌ Fail |
| Muted text on Background | 3.85 | ❌ Fail |
| White on Warning | 2.60 | ❌ Fail |
| White on Info | 3.72 | ❌ Fail |

## Proposed fixes (not yet approved)

| Change | From | To | Result |
|---|---|---|---|
| Success / Secondary (Berry) | `#D63A7E` | `#D5367B` | White text 4.52:1 |
| Muted | `#8A7690` | `#7E6B84` | 4.51:1 on Background, higher on Card |
| Text on Warning and Info | white | Ink `#2B1631` | Or use these colours only for icons and borders |

## Change log

- **2026-12-02:** Plum palette approved and applied in Sketch. It replaces the original blue palette (Accent `#2455d6`, Header `#1d3557`, Success `#1f8a4c`, Warning `#b45309`).
