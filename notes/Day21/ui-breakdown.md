![Day 21 screen](ui.svg)

# Topic 15 (part 1): TypeScript Models, Day 21: One Topic Model

The picture shows two rows opened to display the optional notes, and the model file. Orange tags are labels, not part of the app.

## What is new today
- `src/app/topic.model.ts`: `TopicStatus`, `TopicLevel`, `Topic` (with `readonly id` and optional `note`).
- `App` imports the model instead of declaring `interface Topic`; `setStatus` takes a `TopicStatus`.
- `TopicCard` inputs are typed with the model; `status` stores `TopicStatus | 'unknown'`; new optional input `note`; `STATUS_LABELS` is an exhaustive `Record`; `statusKey` was removed (the transform already produces the key).
- Two starter topics carry notes (`The app shell`, `Your first extra component`).

## Components
Budget: `App`, `Sidebar`, `TopicCard`. The model file is not a component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | State, data | `STARTER_TOPICS: Topic[]` (5 items; notes on ids 2 and 4) | `app.ts`, `app.html` |
| `TopicCard` | One topic | `status = input<TopicStatus \| 'unknown', string>('todo', { transform: toStatus })`, `difficulty = input<TopicLevel>('Easy', { alias: 'level' })`, `note = input<string>()` | `topic-card.ts` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |
| model | Types only | `TopicStatus`, `TopicLevel`, `Topic` | `topic.model.ts` |

## HTML elements used
| Element | What it does |
|---|---|
| `p.details` | Now includes `Note: ...` only when a note exists |

## CSS used
No new rules.

## Unchanged from yesterday
All styling, the tiles, the action bar, selection, favorites, effects, the rest of the page.
