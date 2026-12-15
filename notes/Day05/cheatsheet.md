# Day 05 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| Template scope | a template sees only its own class |
| Inline `template:` / `styles:` | alternative to `templateUrl` / `styleUrl` |
| Encapsulation (Emulated, default) | component CSS only hits its own elements |
| `styles.css` | the only global CSS |
| Parent CSS | cannot reach into a child component |

## HTML
`<li class="active">` - footer text with `<strong>`

## CSS
| Rule | Meaning |
|---|---|
| `li.active` | element with both |
| `li .active` | `.active` inside an `li` (different!) |
| `border-left: 4px solid transparent` | reserve space for a bar |
| `margin-top: auto` | push to the end of a flex column |
| equal weight | later rule wins |

## Memory rule
Each component is a closed box: its template sees its class, its CSS styles its elements. A border takes space even when transparent.
