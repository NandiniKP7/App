# Day 20 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `effect(() => { ... })` | runs once, then again when a signal it read changes |
| create it in the constructor or a field initializer | needs Angular's context |
| side effect | anything outside the calculation (console, tab title, storage) |
| `effect((onCleanup) => { onCleanup(() => ...) })` | stop what the last run started |
| a computed with an unchanged answer | does not wake the effect |
| `effect` first run | happens at the start: load before it can save |
| not for | copying signal to signal, button presses, anything the page shows |

## HTML
`<title>` / `document.title` - `code` element

## CSS
Dashed border = developer-only line - monospace font for code values

## Memory rule
Computed makes the value, effect delivers it outside, handlers react to presses.
