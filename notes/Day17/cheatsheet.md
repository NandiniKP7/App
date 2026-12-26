# Day 17 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `x = computed(() => formula)` | derived, read-only signal |
| `x()` | read it |
| dependency tracking | the signals read while the formula runs are its dependencies |
| lazy + cached | runs only when read after a change |
| computed of computed | allowed |
| `total === 0 ? 0 : a / total` | guard against `NaN` |
| `x.set(...)` | does not exist for computed |
| stale computed | it read a plain property, or the source was changed in place |

## HTML
Tile = `div` + two `span`s - progress bar with `role="progressbar"` and `[attr.aria-valuenow]`

## CSS
`display: grid` - `grid-template-columns: repeat(4, 1fr)` - `fr` = share of free space - `font-variant-numeric: tabular-nums`

## Memory rule
Store the fact once, compute the rest, and always ask "what if the list is empty?".
