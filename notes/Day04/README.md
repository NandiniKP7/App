# Day 04: Your First Extra Component (the Sidebar)

![What we build today](ui.svg)

Until now `App` did everything. Today you cut the sidebar out of `App` and make it a **component** of its own. The finished screen looks **identical** (the orange outline in the picture marks the new component). That is the point: splitting a component is a **refactor**: the structure changes, the behaviour does not.

## What you will learn
**Angular:** what a component is (class + template + styles); `@Component`, `selector`, `imports`; `ng generate component`; when to split.
**HTML:** `header` (the intro of a section), `aside`, `nav`, `main` as meaning-carrying regions.
**CSS:** `:hover`, `cursor`, and the special `:host` selector for the component's own tag.

---

## Part 1: Components (Angular)

### 1. What is a component?
A component is **one piece of the screen with its own three parts**:

| Part | File | Job |
|---|---|---|
| Class | `sidebar.ts` | data and behaviour (TypeScript) |
| Template | `sidebar.html` | what it shows (HTML) |
| Styles | `sidebar.css` | how it looks (CSS) |

`App` is already one. You have been using it for three days.

> QE comparison: a component is like a page-object for one area of the page: it owns its selectors (template) and its actions (class).

### 2. The `@Component` decorator
Open `app.ts`. The part with `@` is a **decorator**: it attaches settings to the class under it.
```ts
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { }
```
- `selector`: the **HTML tag name** that shows this component. `app-root` -> `<app-root>`.
- `templateUrl` / `styleUrl`: which files hold template and styles.
- `imports`: the **other components** this template is allowed to use. Today it is empty; after today it contains `Sidebar`.

Rule: Angular does not guess. If a template uses `<app-sidebar>` and `Sidebar` is not in `imports`, the build fails.

### 3. Generating a component
In a **second** terminal (leave `ng serve` running), inside `learnbuddy`:
```
ng generate component sidebar --skip-tests
```
The CLI creates `src/app/sidebar.ts`, `sidebar.html`, `sidebar.css`. The class is `Sidebar`, the selector is `app-sidebar` (the `app-` prefix is added for you). Open `sidebar.ts` and read it: it looks like `app.ts`.

### 4. Using it
1. In `app.ts` add `import { Sidebar } from './sidebar';` at the top and `Sidebar` inside `imports: [ ]`.
2. In `app.html` write `<app-sidebar />` where the `<aside>` used to be.
(`<app-sidebar />` and `<app-sidebar></app-sidebar>` mean the same.)

### 5. When should something become a component?
Split when a piece has **its own job and its own look**, and you can name it in one word: the sidebar. Do **not** split just to make files smaller: every component adds a place to look. In this course the next component arrives on Day 13, because until then there is nothing else that repeats or has its own job.

### 6. What moves with a component
When the sidebar leaves `App`, three things move with it:
- the **markup** (`aside ... /aside`),
- the **CSS rules** only the sidebar uses (`.sidebar`, `.brand`, the sidebar list rules),
- the **data** only the sidebar uses (none yet).

What stays: the shell (`.shell`), the main area and the hero. They are not the sidebar's business.

### 7. A component's styles are private
By default Angular adds a hidden marker to every element of a component and to every CSS selector in that component's CSS. So `.sidebar li` in `sidebar.css` only affects `li` elements **inside the sidebar's own template**. (Day 05 digs into this.)

### 8. The host element and `:host`
`<app-sidebar>` is a real element in the page, called the component's **host**. Browsers do not know it, so by default it is `display: inline`. Inside a flex row it becomes a flex item of `.shell`, but the `<aside>` inside it is only as tall as its content, so the dark teal would stop halfway down the window. Fix it in `sidebar.css`:
```css
:host {
  display: flex;
  flex-shrink: 0;
}
```
`:host` selects the component's own tag. Now the host is a flex container: its child `aside` stretches to full height, and the host itself refuses to shrink. (Verified on angular.dev "Styling components": `:host` is supported.)

---

## Part 2: HTML and CSS you meet today

### 9. `header`
`<header>` is the introduction of a section or page: here the pill, the title and the tagline. It changes no look by default; it tells readers and tools "this is the heading area".

### 10. `:hover` and `cursor`
```css
.sidebar li:hover {
  background: #14485a;
  color: white;
  cursor: pointer;
}
```
- `:hover` is a **pseudo-class**: the rule applies only while the mouse is over the element.
- `cursor: pointer` shows the hand. Use it for things that react to clicks. (Today the menu items do nothing yet; the hand promises something, so keep the promise on Day 05+.)
- Both belong in the rule of the element they affect. Order matters when two rules fight: the later one wins if they are equally specific.

### 11. Folder picture
```
src/app/
  app.ts  app.html  app.css       <- shell, main, hero
  sidebar.ts  sidebar.html  sidebar.css   <- sidebar only
```

---

## Common problems
- **`'app-sidebar' is not a known element`.** `Sidebar` is missing from `imports` in `app.ts` (or the import line is missing).
- **Dark teal stops halfway.** The host element has no `display: flex`.
- **Sidebar styles vanished.** The CSS is still in `app.css`; styles are private to the component that owns them.
- **Brand text shows nothing.** `{{ title }}` belongs to `App`; the sidebar template cannot see it. Type the text in `sidebar.html` for now (Day 05 explains why).
- **Two `ng` commands fight.** Run `ng generate` in a second terminal; keep `ng serve` running.

## Recap
- A component = class + template + styles; `selector` is its tag; `imports` lists the components it uses.
- `ng generate component name --skip-tests` creates the three files.
- Markup, its CSS and its data move together; the host element needs `:host` rules.
- `:hover` styles the mouse-over state; `cursor: pointer` shows a hand.

## Next
Open `requirements.md`.
