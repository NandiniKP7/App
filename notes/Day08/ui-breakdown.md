![Day 08 screen](ui.svg)

# Topic 05: Event Binding, Day 08: Select, Search, Reset

## What is new today
- Clicking a track title selects it; hero, border and message agree.
- Search box with a live line; Reset button.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards, toolbar | previous data + `searchText = ''`; methods `selectTrack`, `reset`, `onSearch`; getter `message` | `app.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `h3.card-head > button.select` | Clickable title row with icon |
| `div.toolbar` | Row for search + Reset |
| `input.search[type=search]` | Search box (`aria-label`, `[value]`, `(input)`) |
| `button.reset` | Reset |
| `p.search-line`, `p.message` | Live line, selection message |

## CSS used
| Rule | What it does |
|---|---|
| `.card .select` | Button that looks like content |
| `.toolbar`, `.search`, `.reset` | Search row |
| `.search-line`, `.message` | Muted text lines |

## Unchanged from yesterday
Hero, sidebar, bars, icons, state classes, `clamp`, `isComplete`, `stateOf`.
