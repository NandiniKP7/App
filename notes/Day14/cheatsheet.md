# Day 14 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `started = output<number>()` | declare an announcement with a number payload |
| `output()` | announcement without data |
| `started.emit(topicId())` | send it |
| `(started)="logAction('Started', $event)"` | parent listens; `$event` is the payload |
| `$event` (output) vs `$event` (DOM) | the emitted value vs the browser's event object |
| `topicId = input.required<number>()` | the card must know who it is |
| `array.find(fn)` | first match or `undefined` |

## HTML
Buttons with `[attr.aria-label]="'Start ' + name()"` - `type="button"`

## CSS
Filled = primary, outlined = secondary - border + smaller padding = same height - `:focus-visible` list of selectors

## Memory rule
Inputs down, events up. The card announces, the owner decides.
