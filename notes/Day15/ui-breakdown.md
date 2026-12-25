![Day 15 screen](ui.svg)

# Topic 10 (part 1): Writable Signals, Day 15: Selected Topic

The picture shows the finished Day 15. Orange tags are labels, not part of the app.

## What is new today
- `selectedId`, a signal holding a topic id or `null`.
- A `Select next` button, a ring on the selected row, the line `Selected topic: ...`.
- `selectedTrack` is now a signal as well (exercise 2).

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Everything except one topic | `selectedId = signal<number \| null>(1)`, `selectedTrack = signal('Angular')`; `selectedTitle` getter; `selectNext()`; Clear sets `null`, Restore sets `1` | `app.ts`, `app.html`, `app.css` |
| `TopicCard` | unchanged | unchanged | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `li.topic-row` with `aria-current` | The selected row is marked |
| `button.secondary` (`Select next`) | Moves the selection |
| `p.selected-line` | Text of the selection |

## CSS used
| Rule | What it does |
|---|---|
| `.topic-row.selected` | Green border plus 2px ring |
| `.selected-line` | Bold dark line |

## Unchanged from yesterday
The card, its inputs and outputs, chips, stripes, labels, the log line, the rest of the page.
