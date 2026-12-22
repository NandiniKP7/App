![Day 12 screen](ui.svg)

# Topic 08 (part 1): Parent to Child with input(), Day 12: TopicCard

The picture shows the finished Day 12. The screen looks the same as Day 11; the dashed amber boxes show which part of each row is now the `TopicCard` component. Orange tags are labels, not part of the app.

## What is new today
- Third component `TopicCard` (`src/app/topic-card.*`) created with `ng generate component topic-card --skip-tests`.
- Two inputs: `name` and `status`, bound from `App`.
- CSS for badges and Start moved from `app.css` to `topic-card.css`.

## Components
Budget: `App`, `Sidebar`, `TopicCard` only. Never another one.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards, check-in, Topics list (`ul`, `li`, chip, zebra, labels, tools) | all earlier data; imports `TopicCard` | `app.*` |
| `TopicCard` | One topic: checkbox, title, status badge, Start | inputs `name = input('')`, `status = input('todo')` | `topic-card.ts`, `.html`, `.css` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `app-topic-card` | Host element of the card, flex row |
| `li.topic-row` | Stays in `App`, wraps chip, card, label |
| `input.pick`, `span.topic-title`, `span.status`, `button.start` | Now inside the card template |

## CSS used
| Rule | What it does |
|---|---|
| `:host` (card) | Flex row, fills the row, gap 12px |
| `.topic-title`, `.status*`, `.start` (card) | Moved from `app.css`, unchanged values |
| `.topic-row`, `.even`, `.num`, `.tag` (App) | Stay |

## Unchanged from yesterday
What the learner sees, every behaviour, `sidebar.*`.
