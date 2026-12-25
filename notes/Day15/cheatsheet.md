# Day 15 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `x = signal(1)` | a box holding a value; announces changes |
| `signal<number \| null>(1)` | explicit type (union) |
| `x()` | read, in class and template |
| `x.set(3)` | write |
| `x = 3` | WRONG: replaces the box |
| `{{ x }}` | prints the box, not the value |
| `a % n` | remainder: wraps an index |
| `[attr.aria-current]="cond ? 'true' : null"` | `null` removes the attribute |

## HTML
`aria-current="true"` marks the current item

## CSS
`box-shadow: 0 0 0 2px colour` ring that does not move layout

## Memory rule
Round brackets read, `.set()` writes, never `=`.
