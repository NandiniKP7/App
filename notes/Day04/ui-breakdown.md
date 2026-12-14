![Day 04 screen](ui.svg)

# Topic 03 (part 1): Components, Day 04: Extract the Sidebar

## What is new today
- A second component, `Sidebar` (selector `app-sidebar`), owns the whole sidebar.
- `App` shrinks to the shell, main area and hero.
- Hover effects on menu items and on the green button.

## Components
| Component | Owns | Data | Files |
|---|---|---|---|
| `App` | Shell, main area, hero | the seven properties of Day 03 | `app.ts`, `app.html`, `app.css` |
| `Sidebar` | Brand and four menu labels | none (brand typed in its template for now) | `sidebar.ts`, `sidebar.html`, `sidebar.css` |

## HTML elements used
| Element | What it does |
|---|---|
| `<app-sidebar />` | The Sidebar component inside `.shell` |
| `<header>` | Wraps pill, title, tagline in the hero |
| `aside`, `nav`, `ul`, `li` | now in `sidebar.html` |

## CSS used
| Rule | File | What it does |
|---|---|---|
| `:host { display: flex; flex-shrink: 0; }` | `sidebar.css` | Makes the host fill the height and never shrink |
| `.sidebar`, `.brand`, `.sidebar ul`, `.sidebar li` | `sidebar.css` | Moved, same values |
| `.sidebar li:hover` | `sidebar.css` | Hover background, hand cursor |
| `.hero button:hover` | `app.css` | Darker green, hand cursor |

## Unchanged from yesterday
All hero content and properties in `app.ts`; `.shell`, `.main`, `.hero`, `.pill`, `.badge` rules; global `styles.css`.
