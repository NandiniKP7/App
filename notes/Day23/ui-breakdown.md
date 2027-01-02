![Day 23 screen](ui.svg)

# Topic 16 (part 1): Pipes, Day 23: Formatting With Pipes

The picture shows the hero and the topics line with the pipes at work. Orange tags are labels, not part of the app.

## What is new today
- `App` holds real dates: `today = new Date(2026, 11, 8)` and `lastStudied: Date | null = new Date(2026, 11, 7, 18, 30)`. `todayLabel` is gone.
- Pipes in use: `date`, `uppercase`, `lowercase`, `titlecase`, each imported in `App`.
- The pill is a `time` element with `[attr.datetime]`; a new line `Last studied: Mon 7 Dec, 6:30 PM` (or `not yet` when there is no value).
- The capitals line, the search line and `Selected topic:` use pipes.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. Pipes are not components.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | the dates and what is shown | pill `Tuesday, 8 December 2026`; studied `Mon 7 Dec, 6:30 PM`; capitals `NANDINI`; selected line `Create The App` for topic 1 | `app.ts`, `app.html` |
| `TopicCard` | unchanged | unchanged | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `time[datetime]` | a date the machine can read |
| `@if (lastStudied) { ... } @else { not yet }` | text when the value is missing |

## CSS used
No new rules.

## Unchanged from yesterday
All styling, the card, subtopics, tiles, action bar, selection, favorites, effects, sidebar.
