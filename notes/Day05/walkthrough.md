# Day 05: Components Have Their Own Data and Styles: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
The sidebar gets its own data, a footer and an active item (see `ui.svg`). Only the three `sidebar.*` files change.

## Build it, step by step

### Step 1: Data in `Sidebar`
Open `sidebar.ts` and add the two properties (finished file below).
**You should see:** no change on screen.

### Step 2: Use it in the template
In `sidebar.html` replace the typed brand by `{{ brand }}`, add `class="active"` to the Dashboard `li`, and add the footer after `</nav>`.
**You should see:** the brand looks the same; `Signed in as Nandini` appears right under the menu (not yet at the bottom); Dashboard has no special look yet.

### Step 3: Footer to the bottom
In `sidebar.css` add `display: flex; flex-direction: column;` to `.sidebar`, and a `.footer` rule with `margin-top: auto`.
**You should see:** the footer jumps to the bottom of the column.

### Step 4: Active item without jumping text
Change `.sidebar li` (padding, transparent border) and add `.sidebar li.active` **after** `.sidebar li:hover`.
**You should see:** Dashboard has a pale bar and lighter background; all labels stayed where they were.

### Step 5: Test the walls
Type `{{ sessionsDone }}` in `sidebar.html`, save, read the terminal, then remove it again by writing the right thing (exercise 1).

## Exercise solutions

### 1. The scope puzzle
`{{ sessionsDone }}` in `sidebar.html` fails the build: the terminal says the property `sessionsDone` does not exist on type `Sidebar`. Sentence: "a template can only see the properties of its own component class."

### 2. The encapsulation puzzle
- (a) `.active { color: red; }` in `app.css`: nothing changes in the sidebar, because `app.css` only reaches elements from `app.html`.
- (b) in `styles.css`: the sidebar's `li.active` text changes (global CSS has no marker and applies everywhere; whether it wins over the component rule depends on weight, so try `!important`-free colours and look in the Styles pane).
- (c) in `sidebar.css`: the sidebar's active item changes; the hero is untouched.
Proof: in Elements, sidebar elements carry attributes like `_ngcontent-xxx` that hero elements do not have (the suffix differs).

### 3. Who owns the name?
| Option | Cost |
|---|---|
| A: two copies (today) | change in two places, they drift apart |
| B: only `App` has it | `Sidebar` cannot show it (cannot read `App`) |
| C: `App` owns, hands it to `Sidebar` | needs inputs (a later topic) |
Choice for now: A, knowing it is a temporary compromise.

### 4. No jumping text
Every `li` has `border-left: 4px solid transparent` and left padding 8px (8 + 4 = 12, the old padding). `.active` only changes `border-left-color`, so the box size is identical in both states.

## The finished files

### `src/app/sidebar.ts`
```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  brand = '❖ LearnBuddy';
  learnerName = 'Nandini';
}
```

### `src/app/sidebar.html`
```html
<aside class="sidebar">
  <div class="brand">{{ brand }}</div>
  <nav>
    <ul>
      <li class="active">Dashboard</li>
      <li>My Learning</li>
      <li>Calendar</li>
      <li>My Diary</li>
    </ul>
  </nav>
  <div class="footer">Signed in as <strong>{{ learnerName }}</strong></div>
</aside>
```

### `src/app/sidebar.css`
```css
:host {
  display: flex;
  flex-shrink: 0;
}

.sidebar {
  width: 220px;
  display: flex;
  flex-direction: column;
  background: #0e3441;
  color: white;
  padding: 24px 16px;
  box-sizing: border-box;
}

.brand {
  font-size: 20px;
  font-weight: bold;
  color: #e3f5ed;
  margin-bottom: 32px;
}

.sidebar ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar li {
  padding: 12px 12px 12px 8px;
  border-left: 4px solid transparent;
  color: #bcd6da;
  border-radius: 6px;
  font-size: 15px;
}

.sidebar li:hover {
  background: #14485a;
  color: white;
  cursor: pointer;
}

.sidebar li.active {
  background: #14485a;
  color: white;
  border-left-color: #e3f5ed;
}

.footer {
  margin-top: auto;
  font-size: 13px;
  color: #bcd6da;
}

.footer strong {
  color: white;
}
```

### `src/app/app.ts`, `app.html`, `app.css`, `styles.css`
Unchanged from Day 04 (see `Day04/walkthrough.md`, "The finished files").

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] `notes/day05.md` has four answers and no experiment rule is left in any CSS file.
- [ ] Still two components.

## Recap
- A template sees only its own class.
- Component CSS is private; `styles.css` is global.
- `margin-top: auto` in a flex column pushes to the end; a transparent border reserves the space for a bar.

## If something breaks
- **Terminal: property does not exist.** Wrong class: the property is in `App`, the template is `Sidebar`'s.
- **Footer not at the bottom.** `.sidebar` is not `display: flex; flex-direction: column;`, or `:host` lost its `display: flex`.
- **Active look missing.** `li.active` has no space; the rule is in `sidebar.css`.
- **Text shifted.** Padding must be 12px 12px 12px 8px with the 4px transparent border.
