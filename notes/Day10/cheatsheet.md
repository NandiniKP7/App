# Day 10 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `@for (x of xs; track x.id) { }` | repeat; `track` required |
| `@empty { }` | when the list has no items |
| `@if (cond) { } @else { }` | element exists or not |
| `@switch (v) { @case ('a') { } @default { } }` | pick one |
| `$index`, `$count` | loop locals |
| `track $index` | row = position (risky) |
| `track x.id` | row = item (safe) |
| `interface Topic { ... }` | the shape of an item |
| `[...arr]` | copy of an array |
| `xs.length` | number of items |

## HTML
`ul/li` as rows - checkbox + `aria-label`

## CSS
Row = flex + `align-items: center`; `flex: 1` on the title; badge = pill; never colour alone

## Memory rule
Always: stable `track`, always a `@default`, always an `@empty`.
