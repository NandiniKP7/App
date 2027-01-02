![Day 22 screen](ui.svg)

# Topic 15 (part 2): TypeScript Models, Day 22: Topics With Subtopics

The picture shows topics 4 and 5 opened. Orange tags are labels, not part of the app.

## What is new today
- `src/app/subtopic.model.ts`: `Subtopic` (`readonly id`, `title`, `done`) and `SubtopicToggle` (`topicId`, `subtopicId`).
- `Topic` gets `subtopics: Subtopic[]` (required, may be empty).
- Starter data: topics 1-4 carry subtopics (10 in total, 9 done), topic 5 carries `[]`.
- Card: new input `subtopics`, new output `subtopicToggled`, new computed `subtopicLine`, new method `toggleSubtopic(subtopicId)`; the open panel lists the subtopics.
- `App`: `toggleSubtopic(event)` (copy every level), computeds `subtopicsTotal` and `subtopicsDone`, the topics line ends with `N of M subtopics done`.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. Models are not components.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | the topics and every change to them | `subtopicsTotal` = 10, `subtopicsDone` = 9 at the start; log text `Subtopic changed: <title>` | `app.ts`, `app.html` |
| `TopicCard` | the checklist view, not the data | `subtopics = input<Subtopic[]>([])`, `subtopicToggled = output<SubtopicToggle>()` | `topic-card.ts`, `.html`, `.css` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |
| models | types only | `Subtopic`, `SubtopicToggle`, `Topic` | `subtopic.model.ts`, `topic.model.ts` |

## HTML elements used
| Element | What it does |
|---|---|
| `div.subtopics` | wrapper for the checklist inside the open panel |
| `p.sub-line` | `2 of 3 subtopics done` or `No subtopics yet.` |
| `ul.sub-list > li > label.sub-item` | one tickable row |
| `input[type=checkbox]` | `[checked]` from data, `(change)` to the card method |

## CSS used
| Rule | What it does |
|---|---|
| `.subtopics` | `flex-basis: 100%`, `padding-left: 28px` |
| `.sub-line` | small bold line |
| `.sub-list` | no bullets, column, `gap: 4px` |
| `.sub-item` | flex row, `gap: 8px`, pointer |
| `.sub-item .done` | muted, `line-through` |

## Unchanged from yesterday
The hero, cards, check-in, tiles, tools, action bar, selection, favorites, effects, sidebar, all earlier styles.
