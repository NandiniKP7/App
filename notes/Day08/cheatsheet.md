# Day 08 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `(click)="fn()"` | call a method on click |
| `(input)="fn($event)"` | on every change of a text box |
| `$event` | the event object |
| `(event.target as HTMLInputElement).value` | typed text (in the class) |
| `this.x = ...` | change state in a method |
| `get message(): string { ... }` | getter: read like a property |
| `[value]="x"` | the box shows the data |
| `(keyup.enter)` | only the Enter key |

## HTML
`<button type="button">` for anything clicked - `aria-label` for inputs without a visible label - heading containing a button is valid

## CSS
`font: inherit; color: inherit; background: none; border: none` (button as text) - `:focus-visible` - never remove the focus outline without a replacement

## Memory rule
Event -> method -> state -> view. Store a fact once; derive the rest.
