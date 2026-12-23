![Day 13 screen](ui.svg)

# Topic 08 (part 2): Parent to Child with input(), Day 13: Input Rules

The picture shows the finished Day 13. Orange tags are labels, not part of the app.

## What is new today
- Each topic has `minutes` and `level`; each row shows a second line `45 min · Medium`.
- `TopicCard` inputs: `name` required, `status` with a transform, `minutes` with `numberAttribute`, `difficulty` with the alias `level`.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Everything outside one topic | `Topic` gains `minutes: number`, `level: string`; starter minutes 30, 45, 30, 45, 60; levels Easy, Easy, Easy, Medium, Medium | `app.ts`, `app.html` |
| `TopicCard` | One topic | `name = input.required<string>()`, `status = input('todo', { transform: normaliseStatus })`, `minutes = input(0, { transform: numberAttribute })`, `difficulty = input('Easy', { alias: 'level' })` | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `span.topic-main` | Wrapper stacking title and detail |
| `span.meta` | The line `45 min · Medium` |

## CSS used
| Rule | What it does |
|---|---|
| `.topic-main` | Column that takes the free width |
| `.meta` | 12px muted text |

## Unchanged from yesterday
Chip, stripes, labels, count line, badges, Start rule, buttons, the rest of the page.
