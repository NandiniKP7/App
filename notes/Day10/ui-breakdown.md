![Day 10 screen](ui.svg)

# Topic 07 (part 1): Control Flow, Day 10: Topics List

## What is new today
- A `Topics` section built with `@for`, `@empty`, `@if`, `@switch`.
- Checkbox per row, Clear / Restore / Reverse buttons.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards, check-in, Topics | previous data + `interface Topic`, `STARTER_TOPICS` (5 items), `topics`; methods `clearList`, `restoreList`, `reverseOrder` | `app.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `section.topics`, `h2` | The section |
| `ul.topic-list > li.topic-row` | One row per topic |
| `input.pick[type=checkbox]` | Tick (labelled with `aria-label`) |
| `span.status.status-*` | Badge |
| `button.start` | Start (not for done topics) |
| `li.empty` | Empty state |

## CSS used
| Rule | What it does |
|---|---|
| `.topic-list` | Column of rows with gaps |
| `.topic-row` | Flex row, white card |
| `.status-*` | Four badge colours |
| `.tools` / `.secondary` | Clear, Restore, Reverse buttons |

## Unchanged from yesterday
Everything above the Topics section.
