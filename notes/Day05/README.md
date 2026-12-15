# Day 05: Components Have Their Own Data and Their Own Styles

![What we build today](ui.svg)

Yesterday you cut the sidebar out. Today you learn **the rules of the border** between two components: what each one can see, and whose CSS reaches whom. You also give the sidebar its own data, a footer, and an "active" menu item.

## What you will learn
**Angular:** the three parts of a component again (class, template, styles); `templateUrl` vs an inline `template`; **template scope** (a template only sees its own class); **style encapsulation** (private CSS).
**HTML:** a footer line inside the sidebar, a class that marks the current item.
**CSS:** an `.active` state, `border-left`, `margin-top: auto`, the border-shifts-text trap, transparent borders.

---

## Part 1: What a component can see (Angular)

### 1. One class, one template
A template can read **only** the properties of **its own** class. `app.html` reads `App`; `sidebar.html` reads `Sidebar`. They do not share variables, even though `Sidebar` sits inside `App`'s page.

```ts
// sidebar.ts
export class Sidebar {
  brand = '❖ LearnBuddy';
  learnerName = 'Nandini';
}
```
```html
<!-- sidebar.html -->
<div class="brand">{{ brand }}</div>
...
Signed in as <strong>{{ learnerName }}</strong>
```
Try `{{ sessionsDone }}` in `sidebar.html`: the build fails, because `Sidebar` has no `sessionsDone`. This is exactly the point: each component is a closed box.

> QE comparison: like two page objects. One cannot call the other's private fields; they must be handed data.

### 2. So how will they ever share data?
Later (the Parent to Child topic) a parent hands a value to a child through an `input`. Today you will **feel the need**: the name `Nandini` now lives in two classes. Which one is "the truth"? That is Exercise 3. Do not fix it by copying more.

### 3. Inline or separate files?
`templateUrl: './sidebar.html'` points to a file. You can also write the template inside the decorator:
```ts
@Component({
  selector: 'app-sidebar',
  template: `<aside>...</aside>`,
  styles: `aside { width: 220px; }`
})
```
Same result. Separate files are easier to read once the template has more than a few lines, so this course uses files. Both are valid; recognise both when you read someone else's code.

### 4. Style encapsulation
Angular copies a unique marker onto every element of a component (look in DevTools for attributes like `_ngcontent-...`) and rewrites your CSS selectors to include it. Result: `.active { color: red; }` in `app.css` only touches elements **from `app.html`**. The same class name in `sidebar.css` is a completely separate rule.

```
app.css:      .active { color: red;   }   -> only App's elements
sidebar.css:  .active { color: green; }   -> only Sidebar's elements
```
Two things stay **global**:
- `src/styles.css` (loaded for the whole page, no marker).
- A component's CSS cannot reach into a **child** component's elements. A parent cannot restyle what is inside `<app-sidebar>`.

Angular's styling guide on angular.dev explains the modes (`Emulated` is the default) and warns against `::ng-deep`; do not use it in this course.

---

## Part 2: HTML and CSS you add today

### 5. The footer line
```html
<div class="footer">Signed in as <strong>{{ learnerName }}</strong></div>
```
A small text at the **bottom** of the column. To push it to the bottom you need one new idea.

### 6. `margin-top: auto` in a flex column
Make the sidebar a flex column:
```css
.sidebar { display: flex; flex-direction: column; }
.footer  { margin-top: auto; }
```
`auto` margin means "take all free space on this side". The footer's top margin eats all the empty space between the menu and the bottom, so the footer sits at the bottom. This needs the aside to be as tall as the window, which `:host { display: flex }` from Day 04 ensures.

### 7. The active item
```html
<li class="active">Dashboard</li>
```
```css
.sidebar li.active {
  background: #14485a;
  color: white;
  border-left-color: #e3f5ed;
}
```
`li.active` means "an `li` that also has the class `active`", with no space between them. (A space, `li .active`, would mean "an `.active` **inside** an `li`".)

### 8. `border-left` and the trap
`border-left: 4px solid #e3f5ed;` draws a bar on the left. But a border is **part of the box** (README Day 02). Adding it only to the active item makes that item's text jump 4px to the right. The fix: give **every** item the border, transparent, and let `.active` change only its colour:
```css
.sidebar li {
  padding: 12px 12px 12px 8px;
  border-left: 4px solid transparent;
}
.sidebar li.active { border-left-color: #e3f5ed; }
```
Left padding is 8 instead of 12 so the text stays exactly where it was (8 + 4 = 12).

### 9. Which rule wins?
`.sidebar li:hover` and `.sidebar li.active` have the same weight. When two rules of equal weight set the same property, the **later** one in the file wins. Put `.active` after `:hover` and the active item keeps its look under the mouse.

---

## Common problems
- **Terminal error about a property in `sidebar.html`.** You used an `App` property in `Sidebar`'s template.
- **The active look does not show.** The class is written `li .active` (with a space) or the CSS is in `app.css`.
- **The footer is right under the menu.** `margin-top: auto` needs a flex column parent that is as tall as the window.
- **Text jumps when active.** The other items lack the transparent border.
- **A rule in `app.css` does not reach the sidebar.** That is encapsulation, not a bug.

## Recap
- A template sees only its own class; data must be handed over (later) or kept in the class that uses it.
- A component's CSS is private; only `styles.css` is global.
- `margin-top: auto` pushes something to the end of a flex column.
- Equal-strength rules: the later one wins. A border is part of the box.

## Next
Open `requirements.md`.
