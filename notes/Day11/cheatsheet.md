# Day 11 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `$index` | position, starts at 0 |
| `$count` | number of items (inside the block only) |
| `$first`, `$last` | true on the first / last row |
| `$even`, `$odd` | true when `$index` is even / odd (row 1 is even) |
| `let i = $index, even = $even` | give the values names after `track` |
| `i + 1` | human row number |
| `@if (a) { } @else if (b) { }` | chain of conditions |
| `[attr.title]="expr"` | tooltip text from data |

## HTML
`title` attribute (tooltip, not for important info) - `ul` vs `ol`

## CSS
`border-radius: 50%` + `inline-flex` = round chip - `.a.b` = has both classes - `flex-shrink: 0` - `:nth-child(even)` counts from 1

## Memory rule
Position is not identity: `$index` moves, `topic.id` stays. Loop values live only inside the block.
