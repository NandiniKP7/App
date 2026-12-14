![Day 03 screen](ui.svg)

# Topic 02: String Interpolation, Day 03: Text from Code

## What is new today
- `App` gets seven properties; the template shows them with `{{ }}`.
- Hero gets a date pill, welcome line, track badge, progress line, sessions-left line and a capitals line.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell + hero | `title '❖ LearnBuddy'`, `tagline 'Learn · Practice · Improve'`, `learnerName 'Nandini'`, `todayLabel 'Tuesday, 8 December 2026'`, `selectedTrack 'Angular'`, `sessionsDone 3`, `sessionsTotal 76` | `app.ts`, `app.html`, `app.css` |

## HTML elements used
| Element | What it does |
|---|---|
| `span.pill` | Date pill |
| `strong` | Bold learner name |
| `span.badge` | Green track badge |
| `p.progress-line` | `3 of 76 sessions done` |
| `p.left`, `p.caps` | Exercise lines: sessions left, name in capitals |

## CSS used
| Rule | What it does |
|---|---|
| `.pill` | Mint rounded label, `inline-block`, `border-radius: 999px` |
| `.badge` | Green rounded label, uppercase, `letter-spacing` |
| `.hero .progress-line` | White bold line |
| `.hero .welcome strong` | White bold name |

## Unchanged from yesterday
Shell layout, sidebar (menu, spacing, `flex-shrink: 0`), main area padding, hero card, list, button, link.
