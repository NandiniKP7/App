# Day 18 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `input()` | read-only signal; the parent changes it |
| `signal()` | state owned by this component; `set` / `update` |
| `computed()` | an answer worked out from signals |
| `computed(() => this.minutes() ...)` | derive from inputs inside the card |
| `field = this.status()` | WRONG: a snapshot taken before inputs arrive |
| `expanded.update(open => !open)` | flip a true/false signal |
| `Record<string, string>` | object of text keys to text values |
| `Object.hasOwn(obj, key)` | is the key an own entry? |
| local state lives as long as the component object | `track` decides which object that is |

## HTML
`aria-expanded` on a show/hide button - `@if` removes the hidden panel - native `<details><summary>`

## CSS
`flex-wrap: wrap` + `flex-basis: 100%` starts a new line inside a flex row - link-looking button

## Memory rule
Who owns the fact? Parent: input. This component: signal. Nobody: computed.
