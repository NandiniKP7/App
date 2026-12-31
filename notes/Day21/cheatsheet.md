# Day 21 Cheatsheet (new today)

## Angular / TypeScript
| Item | Meaning |
|---|---|
| `topic.model.ts` | a file of types only, not a component |
| `export interface Topic { ... }` | shape of one item; importable |
| `type TopicStatus = 'todo' \| 'done'` | closed list of allowed texts |
| `readonly id: number` | never reassigned |
| `note?: string` | may be missing: `string \| undefined` |
| `Topic[]`, `signal<Topic[]>(...)`, `input<TopicLevel>(...)` | typed arrays, signals, inputs |
| `input<A, B>(default, { transform })` | stores `A`, accepts `B` |
| `Record<Union, string>` | table that must have every key |
| types are erased at run time | check outside data at the boundary |

## HTML
Render optional content only when it exists

## CSS
Nothing new

## Memory rule
Trust types inside the app, check data at its edges.
