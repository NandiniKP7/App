# Day 22 Cheatsheet (new today)

## Angular / TypeScript
| Item | Meaning |
|---|---|
| `subtopics: Subtopic[]` | a model inside a model; the list may be empty |
| `subtopic.model.ts` | one model per file; import from the bigger thing to the smaller one |
| `output<SubtopicToggle>()` | a named, typed event payload (two ids) |
| `input<Subtopic[]>([])` | an input that is a list of objects, with a default |
| deep change | copy **every level on the path**: list, topic, subtopics, subtopic |
| `{ ...t, subtopics: ... }` | a spread copy is **shallow**: inner lists are still shared unless you copy them |
| `reduce((n, t) => n + ..., 0)` | a running total over a list |
| `unknown` vs `any` | `unknown` must be checked before use; `any` turns checking off |
| `as Type` | a promise to the compiler, not a check |

## HTML
`label` around `input type="checkbox"`; `[checked]` is the property; `(change)` for ticks

## CSS
`text-decoration: line-through`; `flex-basis: 100%` to start a new line in a wrapping flex row

## Memory rule
Copy every level on the path, share everything off it.
