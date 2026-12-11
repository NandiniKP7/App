# Day 02 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `<app-root>` in `index.html` | Placeholder Angular fills |
| `main.ts` / `bootstrapApplication` | Starts Angular with `App` |
| `selector: 'app-root'` | Links `App` to the placeholder |
| `app.config.ts` | App-wide settings (providers) |
| `package.json` scripts | `npm start` = `ng serve` |
| `public/` | Static files served as-is |

## HTML
`<aside>` side column - `<nav>` navigation group - `<main>` main content (once) - `<ul><li>` list

## CSS
| Rule | Meaning |
|---|---|
| padding | space inside the box |
| margin | space outside the box |
| `box-sizing: border-box` | width includes padding+border |
| `border-radius: 16px` | rounded corners |
| `display: flex` | children in a row |
| `flex: 1` | take leftover space |
| `flex-shrink: 0` | never shrink |
| `gap: 4px` | space between flex children |
| `100vh` | window height |

## Memory rule
Padding is inside the colour, margin is outside it, gap is between the children of a flex parent.
