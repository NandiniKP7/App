# Day 19 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| event -> signal update -> derived screen | the pattern |
| `flag.update(v => !v)` | toggle |
| `count.update(n => n + 1)` | counter |
| `list.update(l => [...l, item])` | add |
| `list.update(l => l.filter(x => x.id !== id))` | remove |
| `list.update(l => l.map(x => x.id === id ? { ...x, f } : x))` | change one item |
| `Math.max(0, ...ids) + 1` | next id from the data |
| `a?.b` / `a ?? b` | safe access / fallback |
| `canStart = computed(() => ...)` | availability is derived, never stored |
| `visibleTopics = computed(...)` | a filtered view; the data stays whole |

## HTML
`role="group"` + `aria-label` - toggle button `aria-pressed` - `disabled` skips Tab

## CSS
`margin-left: auto` pushes a flex item right - `.secondary[aria-pressed='true']`

## Memory rule
Keep facts, derive answers; clean up whatever points at a removed item.
