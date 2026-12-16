![Day 06 screen](ui.svg)

# Topic 04 (part 1): Property Binding, Day 06: Track Cards

## What is new today
- A `My Learning` section under the hero with two cards (Angular, TypeScript).
- Progress bars and buttons driven by properties.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, My Learning cards | previous seven + `angularProgress = 40`, `typescriptProgress = 100`; methods `clamp`, `isComplete` | `app.*` |
| `Sidebar` | Brand, menu, footer | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `section.learning`, `h2` | Section and heading |
| `div.cards` | Flex row of cards |
| `div.card`, `h3` | One card and its title |
| `div.bar > div.bar-fill` | Progress bar |
| `p.percent`, `button` | `N% complete`, Continue/Completed |

## CSS used
| Rule | What it does |
|---|---|
| `.cards { display: flex; gap: 16px; }` | Two columns |
| `.card { border: 2px solid #d9e3e5; ... }` | Card box, same size selected or not |
| `.card.selected` | Green border |
| `.bar`, `.bar-fill` | Track and fill, `overflow: hidden` |
| `.card button`, `:disabled` | Green button, grey when disabled |

## Unchanged from yesterday
Both `sidebar.*` files, the hero, `app.ts` properties of Day 03.
