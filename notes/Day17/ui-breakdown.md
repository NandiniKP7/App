![Day 17 screen](ui.svg)

# Topic 11: Computed Signals, Day 17: Stat Tiles

The picture shows the finished Day 17. Orange tags are labels, not part of the app.

## What is new today
- Four stat tiles above the topic tools: `Completed`, `In progress`, `Not started`, `Done` (percentage and bar).
- `doneCount`, `inProgressCount`, `notStartedCount`, `percentDone` are computed signals.
- `message` and `selectedTitle` changed from getters to computed signals (templates read `message()` and `selectedTitle()`).

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | The data and everything derived from it | four computed counts (starter data: 3, 1, 1, 60%); `notStartedCount = total - done - inProgress` | `app.ts`, `app.html`, `app.css` |
| `TopicCard` | unchanged | unchanged | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `div.tiles > div.tile` | Four tiles |
| `span.tile-num`, `span.tile-label` | Number and caption |
| `div.bar[role=progressbar]` | Percent bar with `aria-valuenow` |

## CSS used
| Rule | What it does |
|---|---|
| `.tiles` | Grid, four equal columns, 16px gap |
| `.tile` | White rounded box, column layout |
| `.tile-num` | 32px bold, tabular digits |
| `.tile .bar` | Space above the bar (rules from Day 06 reused) |

## Unchanged from yesterday
Card, star, sort, selection, chips, stripes, labels, log line, the rest of the page.
