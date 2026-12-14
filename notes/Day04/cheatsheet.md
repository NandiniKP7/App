# Day 04 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| Component | class + template + styles |
| `@Component({...})` | decorator holding the settings |
| `selector: 'app-sidebar'` | the tag name |
| `imports: [Sidebar]` | components this template may use |
| `import { Sidebar } from './sidebar';` | the TypeScript import (needed too) |
| `ng generate component sidebar --skip-tests` | creates 3 files |
| `<app-sidebar />` | uses the component |
| Split when | the piece has its own job and look |

## HTML
`<header>` intro of a section - `<aside>` - `<nav>` - `<main>`

## CSS
`:hover` - `cursor: pointer` - `:host { display: flex; }` (the component's own tag)

## Memory rule
Markup, its CSS and its data move together. A new tag you use must be in `imports`.
