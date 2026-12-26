![Day 19 screen](ui.svg)

# Topic 13: Signal-Based State Changes, Day 19: Action Bar

The picture shows the finished Day 19 with `Hide done topics` pressed and topic 4 selected. Orange tags are labels, not part of the app.

## What is new today
- An action bar: `Start lesson`, `Pause`, `Mark complete`, `Remove selected`, `Add topic`, `Hide done topics`.
- Computed availability: `canStart`, `canPause`, `canComplete`, `canRemove`.
- `visibleTopics` (filtered view), `selectedTopic`, `hideDone`, `actionCount` and `lastAction` as signals.
- Two different empty messages.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | All the state and every change to it | `lastAction = signal('Nothing yet')`, `actionCount = signal(0)`, `hideDone = signal(false)`; new topics `{ title: 'New topic N', status: 'todo', minutes: 30, level: 'Easy' }` | `app.ts`, `app.html`, `app.css` |
| `TopicCard` | unchanged | unchanged | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `div.action-bar[role=group]` | Labelled group of buttons |
| `button.secondary[disabled]` | Availability from computed values |
| `button.secondary[aria-pressed]` | The hide toggle |
| `li.empty` (two variants) | Cleared versus hidden |

## CSS used
| Rule | What it does |
|---|---|
| `.action-bar` | Wrapping flex row, 12px gap |
| `.action-bar .spaced` | `margin-left: auto` |
| `.secondary[aria-pressed='true']` | Filled green when pressed |

## Unchanged from yesterday
The card, tiles, selection ring, stars, sort, reverse, chips, stripes, labels, the rest of the page.
