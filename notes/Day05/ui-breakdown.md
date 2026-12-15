![Day 05 screen](ui.svg)

# Topic 03 (part 2): Components, Day 05: Scope and Encapsulation

## What is new today
- `Sidebar` has its own properties (`brand`, `learnerName`) and a footer `Signed in as Nandini`.
- `Dashboard` has the active look; all items keep the same box size.
- Notes about scope and encapsulation (experiments).

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, main, hero | seven properties (unchanged) | `app.*` |
| `Sidebar` | Brand, menu, footer | `brand = '❖ LearnBuddy'`, `learnerName = 'Nandini'` | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `li.active` | The current menu item |
| `div.footer` | `Signed in as` + `<strong>{{ learnerName }}</strong>` |

## CSS used
| Rule | What it does |
|---|---|
| `.sidebar { display: flex; flex-direction: column; }` | Column so the footer can be pushed down |
| `.footer { margin-top: auto; }` | Footer at the bottom |
| `.sidebar li { border-left: 4px solid transparent; padding: 12px 12px 12px 8px; }` | Reserved bar space, text unchanged |
| `.sidebar li.active` | Background, white text, pale bar |

## Unchanged from yesterday
All of `App`'s files, hero, hover effects, host rule.
