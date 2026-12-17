# Day 07 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `[src]="path"` | image path from data |
| `[class]="name"` | a class name from data (static classes are kept) |
| `[class.x]="cond"` | toggle one class |
| `[attr.aria-valuenow]="n"` | bind an attribute (no property exists) |
| `public/` | served as-is; use `icons/x.svg` |

## HTML
`<img alt="">` decorative - `alt="text"` meaningful - never omit
`role="progressbar"` + `aria-valuemin/max/now` + `aria-label`

## CSS
`align-items: center` - fixed `width`/`height` for images - `.card.complete .percent` (state descendant)

## Memory rule
Choose `alt` on purpose. If `[name]` is rejected, try `[attr.name]`.
