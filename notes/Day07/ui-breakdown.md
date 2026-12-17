![Day 07 screen](ui.svg)

# Topic 04 (part 2): Property Binding, Day 07: Icons, States, Accessibility

## What is new today
- Icons from `public/icons/` on each card.
- A state class on each card and a speaking progress bar.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards | previous data + `angularIcon = 'icons/track-a.svg'`, `typescriptIcon = 'icons/track-ts.svg'`; method `stateOf` | `app.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `div.card-head > img.icon + h3` | Icon beside the title |
| `div.bar[role=progressbar]` | Accessible progress bar |

## CSS used
| Rule | What it does |
|---|---|
| `.card-head { display: flex; align-items: center; gap: 12px; }` | Icon and title in a row |
| `.icon { width: 36px; height: 36px; }` | Fixed icon size |
| `.card.in-progress .percent`, `.card.complete .percent`, `.card.not-started h3` | State looks |

## Unchanged from yesterday
Hero, sidebar, `clamp`, `isComplete`, selected-card border, disabled button.
