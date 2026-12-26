![Day 18 screen](ui.svg)

# Topic 12: Signal Inputs, Day 18: A Card That Computes

The picture shows the finished Day 18. Row 4 is shown with its details open. Orange tags are labels, not part of the app.

## What is new today
- `TopicCard` derives its text with `computed`: `meta`, `detail`, `statusKey`, `statusLabel`, `statusClass`.
- A `Details` toggle with local state `expanded = signal(false)`.
- The `@switch` for the badge is replaced by a lookup table `STATUS_LABELS`.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | unchanged | unchanged | `app.*` |
| `TopicCard` | One topic and its own panel state | `STATUS_LABELS` (done, in-progress, todo, unknown); computed `meta`, `detail`, `statusKey`, `statusLabel`, `statusClass`; `expanded = signal(false)`; `toggleDetails()` | `topic-card.ts`, `.html`, `.css` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `button.details-toggle` with `aria-expanded` | Opens and closes the panel |
| `p.details` | Sentence shown only while open |
| `span.status` with `[class]` | Badge, class from `statusClass()` |

## CSS used
| Rule | What it does |
|---|---|
| `:host` + `flex-wrap: wrap` | The card row may wrap |
| `.details` | Full-width line, indented under the title |
| `.details-toggle` | Link-looking button |
| `.status-in-progress` | Renamed from `.status-progress` to match the key |

## Unchanged from yesterday
All of `App`, the tiles, buttons, star, selection, chips, stripes, labels, the log line.
