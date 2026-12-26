![Day 20 screen](ui.svg)

# Topic 14: effect(), Day 20: Talking to the Outside

The picture shows the end of the Topics section plus mock-ups of what the effects touch (browser tab, console, storage). Orange tags are labels, not part of the app.

## What is new today
- `tabTitle = computed(...)` and four effects created in the constructor: console log, tab title, delayed log with cleanup, saving favorites.
- `loadFavorites()` reads saved favorites before the signal exists.
- A debug line `Tab title now: ...` at the bottom of the Topics section.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | State, effects, debug line | `FAVORITES_KEY = 'learnbuddy.favorites'`; `tabTitle` = `LearnBuddy · N% done`; 1000 ms delay in the cleanup demo | `app.ts`, `app.html`, `app.css` |
| `TopicCard` | unchanged | unchanged | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `p.debug` with `code` | Shows the tab title text |
| `<title>` (in `index.html`, not edited) | The text the effect rewrites through `document.title` |

## CSS used
| Rule | What it does |
|---|---|
| `.debug` | Dashed developer line, 12px |
| `.debug code` | Monospace value |

## Unchanged from yesterday
Everything visible above the debug line, the card, the action bar, the tiles, the rest of the page.
