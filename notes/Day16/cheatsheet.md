# Day 16 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `signal<Topic[]>([...])` | a box holding a list |
| `x.set(v)` | replace, new value independent of old |
| `x.update(old => new)` | new value from the old one |
| `[...list]`, `list.map`, `list.filter` | new arrays |
| `{ ...obj, field }` | new object with one field replaced |
| `push`, `splice`, `sort`, `reverse` | change in place: copy first |
| `ids.includes(id)` | is it in the list? |
| `[...ids, id]` / `ids.filter(x => x !== id)` | add / remove |
| `[isFavorite]` + `(favoriteToggled)` | flag down, event up |

## HTML
Toggle button: `aria-pressed="true|false"` + a changing symbol + `aria-label`

## CSS
Attribute selector `.fav[aria-pressed='true']`

## Memory rule
New array, new object, every time. A spread copy is only one level deep.
