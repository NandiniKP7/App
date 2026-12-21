![Day 11 screen](ui.svg)

# Topic 07 (part 3): Control Flow, Day 11: Loop Variables

The picture shows the finished Day 11 (core plus the four exercises). Orange tags are labels, not part of the app. The picture crops to the Topics section; everything above it is unchanged.

## What is new today
- Each row has a number chip (`i + 1`), a zebra class (`even`), and a `First` / `Last` / `Only topic` label.
- A count line above the list, and a `Topic n of N` tooltip on each chip.

## Components
Budget: `App`, `Sidebar`, and `TopicCard` (arrives Day 12). No new component today.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards, check-in, Topics | unchanged data; the `@for` now names `i`, `first`, `last`, `even`, `count` | `app.html`, `app.css` (`app.ts` unchanged) |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `span.num` | Number chip, `[attr.title]` tooltip |
| `span.tag` | First / Last / Only topic label |
| `p.count-line` | `5 topics` above the list |

## CSS used
| Rule | What it does |
|---|---|
| `.num` | 28px dark round chip, centred digit |
| `.topic-row.even` | Tint for rows whose index is even |
| `.tag` | Small outlined uppercase label |
| `.count-line` | Muted line above the list |

## Unchanged from yesterday
`app.ts`, the sidebar, hero, cards, check-in, all Day 10 buttons and behaviour.
