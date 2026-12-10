# Day 01 Cheatsheet

## Commands
| Command | What it does |
|---|---|
| `node -v` / `npm -v` / `ng version` | Check the tools |
| `npm install -g @angular/cli` | Install the `ng` command |
| `ng new learnbuddy --skip-tests` | Create the project (CSS, SSR No, zoneless No, AI tools None) |
| `cd learnbuddy` | Go into the project folder |
| `ng serve` | Run at `http://localhost:4200/`; reloads on save |
| `Ctrl+C` | Stop `ng serve` |

## Angular files
| File | Role |
|---|---|
| `src/app/app.ts` | Class `App` + `@Component` settings (`selector: 'app-root'`) |
| `src/app/app.html` | What `App` shows |
| `src/app/app.css` | CSS for `App` only |
| `src/styles.css` | Global CSS |

```ts
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
```

## HTML
| Element | Use it for |
|---|---|
| `<h1>` | The main heading |
| `<p>` | A paragraph |
| `<div>` | A plain container (groups things, carries a `class`) |
| `<ul>` + `<li>` | A list and its items |
| `<button>` | Something the visitor clicks |
| `<a href="...">` | A link |

```html
<div class="landing">           <!-- opening tag, attribute class="landing" -->
  <h1>Title</h1>                <!-- main heading -->
  <p>Built with <a href="https://angular.dev">Angular</a></p>
</div>                          <!-- closing tag -->
```
Block elements (`div`, `h1`, `p`, `ul`) start a new line. Inline elements (`a`, `button`) sit inside a line.

## CSS
```css
.landing { property: value; }    /* class selector */
.landing p { color: #bcd6da; }   /* p inside .landing */
```
| Property | Meaning |
|---|---|
| `color` | text color (inherited by children; buttons bring their own) |
| `background` | color behind content |
| `text-align: center` | center text and inline things (buttons, links) |
| `font-size: 48px` | text size |
| `padding-top: 80px` | space inside, above content |
| `padding: 12px 24px` | vertical then horizontal space inside |
| `margin: 0` | no space outside |
| `min-height: 100vh` | at least the window height |
| `box-sizing: border-box` | padding counts inside the size |
| `border: none` | remove a border |
| `list-style: none` | no bullets |

## Which rule wins
1. A rule on the element itself beats an inherited value.
2. More specific selector beats less specific.
3. Equal: the later rule wins.
4. Your rules beat the browser's built-in ("user agent") rules.

## DevTools (`F12`)
| Where | What you learn |
|---|---|
| Elements tab | The real HTML on the page |
| Styles panel | Rules that match; crossed-out = overridden; source on the right |
| Computed panel | The final value the browser uses |
| Console tab | Errors and warnings |

## Memory rule
1. HTML says what is on the screen; CSS says how it looks.
2. `ng serve` runs the app: save the file and the browser reloads.
3. A CSS rule is `selector { property: value; }`: check the dot, the colon and the semicolon.
4. When a style does not apply, open DevTools and find the crossed-out line.
