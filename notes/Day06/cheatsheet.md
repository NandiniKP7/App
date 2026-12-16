# Day 06 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `[disabled]="expr"` | bind a property |
| `disabled="false"` | still disabled (attribute present) |
| `[style.width.%]="n"` | width in percent from a number |
| `[class.selected]="cond"` | class added when true |
| `a ? b : c` | ternary |
| `===` | equal value and type |
| `Math` in a template | not available: use a method |
| `clamp(n)` | method called from the template |

## HTML
`section` - `h2` / `h3` - `button` with `disabled`

## CSS
`overflow: hidden` - progress bar (outer + fill) - `:disabled` - `border` same width on all states

## Memory rule
Brackets mean "expression from the class". If a value can change, it needs brackets.
