![Day 14 screen](ui.svg)

# Topic 09: Child to Parent with output(), Day 14: Events Up

The picture shows the finished Day 14. Orange tags are labels, not part of the app.

## What is new today
- Card buttons: `Start` and `Complete` (not done), `Review` (done).
- Three outputs `started`, `completed`, `reviewed`, each emitting the topic id.
- A line `Last action: ...` under the list, driven by `App`.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Topics list, the log line | `lastAction = 'Nothing yet'`, method `logAction(action, id)` | `app.ts`, `app.html`, `app.css` |
| `TopicCard` | One topic and its buttons | `topicId = input.required<number>()`; outputs `started`, `completed`, `reviewed` (`output<number>()`) | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `button.start`, `button.complete`, `button.review` | Card actions with `aria-label` |
| `p.action-line` | The last-action line |

## CSS used
| Rule | What it does |
|---|---|
| `.complete`, `.review` | White button, green 2px border |
| `.start:focus-visible` etc. | Visible focus ring |
| `.action-line` | Muted line under the list |

## Unchanged from yesterday
Chip, stripes, labels, count line, the meta line, badges, Clear / Restore / Reverse, the rest of the page.
