# Day 13 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `input<string>()` | optional, no default: `string | undefined` |
| `input('todo')` | optional with default (type inferred) |
| `input.required<string>()` | parent must supply it or the build fails |
| `input(0, { transform: numberAttribute })` | attribute text becomes a number |
| `input('todo', { transform: fn })` | clean the value on arrival |
| `input('Easy', { alias: 'level' })` | public name `level`, private name differs |
| `booleanAttribute` | text flag to boolean |

## HTML
Wrapper `span` with two inner `span`s for title and detail - extra text stays text

## CSS
`flex-direction: column` - small muted text and its contrast ratio

## Memory rule
Required if no default makes sense; transform cleans but never changes the parent's data.
