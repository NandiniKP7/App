# Day 02: The App Shell: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
A two-column shell (see `ui.svg`): dark teal sidebar on the left, off-white main area on the right, with Day 01's landing content as a rounded teal card.

## Build it, step by step

### Step 1: Start from Day 01
Run `ng serve` in your `learnbuddy` folder. **You should see:** your finished Day 01 screen (full teal window with list, button, link).

### Step 2: Wrap the old content
In `src/app/app.html`, rename the outer `<div class="landing">` to `<div class="hero">` and wrap it so the file looks like this:
```html
<div class="shell">
  <aside class="sidebar">
    <div class="brand">❖ LearnBuddy</div>
    <nav>
      <ul>
        <li>Dashboard</li>
        <li>My Learning</li>
        <li>Calendar</li>
        <li>My Diary</li>
      </ul>
    </nav>
  </aside>

  <main class="main">
    <div class="hero">
      <h1>❖ LearnBuddy</h1>
      <p>Learn · Practice · Improve</p>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>Angular</li>
      </ul>
      <button>Start learning</button>
      <p>Built with <a href="https://angular.dev">Angular</a></p>
    </div>
  </main>
</div>
```
**You should see:** the page looks broken (the `.landing` rules no longer match). That is expected.

### Step 3: Replace the CSS
Open `src/app/app.css` and replace everything with the finished file below (see "The finished files"). **You should see:** the sidebar on the left, the main area on the right, the hero as a rounded card.

### Step 4: Check with DevTools
Press `F12`, select `.main`, open Computed. **You should see:** padding 32px on all sides. Resize the window: the sidebar stays 220px.

## Exercise solutions

### 1. Break the chain
Example rows (yours can differ):
| Change | Prediction | Result | Owner of the link |
|---|---|---|---|
| `<app-root>` -> `<app-roo>` in `index.html` | blank page | blank page, console error about no matching element `app-root` | `index.html` placeholder and `selector` must match |
| `selector: 'app-root'` -> `'app-main'` | blank page | same result | selector in `app.ts` |
| `templateUrl: './app.html'` -> `'./app2.html'` | build error | terminal error: file not found | `templateUrl` in `app.ts` |

**Why it works:** a missing file stops the build (terminal error). A wrong name leaves a working build that finds nothing to fill (blank page, console message).

### 2. The 32px
The gap is **padding on `.main`** (`padding: 32px`). The padding of a parent is never merged with its children's margins, so it stays 32px at the top, right and bottom however many cards you add later. Margin on `.hero` would work for one card, but gets uneven when more cards stack.

### 3. Menu spacing
```css
.sidebar ul {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sidebar li {
  padding: 12px;
}
```
**Why it works:** `padding: 12px` plus the text line (about 17px) gives about 41px of height, with the text centered. `gap` is the 4px between neighbours. Margin on `li` would also work but would add 4px below the last item as well.

### 4. Narrow window
```css
.sidebar {
  flex-shrink: 0;
}
```
**Why it works:** flex items can shrink below their `width` by default. `flex-shrink: 0` forbids it.

## The finished files

### `src/styles.css` (unchanged)
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
```

### `src/app/app.html`
```html
<div class="shell">
  <aside class="sidebar">
    <div class="brand">❖ LearnBuddy</div>
    <nav>
      <ul>
        <li>Dashboard</li>
        <li>My Learning</li>
        <li>Calendar</li>
        <li>My Diary</li>
      </ul>
    </nav>
  </aside>

  <main class="main">
    <div class="hero">
      <h1>❖ LearnBuddy</h1>
      <p>Learn · Practice · Improve</p>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>Angular</li>
      </ul>
      <button>Start learning</button>
      <p>Built with <a href="https://angular.dev">Angular</a></p>
    </div>
  </main>
</div>
```

### `src/app/app.css`
```css
.shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  flex-shrink: 0;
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
  padding: 12px;
  color: #bcd6da;
  border-radius: 6px;
  font-size: 15px;
}

.main {
  flex: 1;
  background: #f4f7f6;
  padding: 32px;
}

.hero {
  background: #0e3441;
  color: white;
  text-align: center;
  padding: 48px 24px;
  border-radius: 16px;
}

.hero h1 {
  font-size: 48px;
  color: #e3f5ed;
}

.hero p {
  color: #bcd6da;
}

.hero ul {
  list-style: none;
  padding: 0;
}

.hero li {
  margin-bottom: 8px;
}

.hero button {
  background: #15965f;
  color: white;
  border: none;
  padding: 12px 24px;
}

.hero a {
  color: #e3f5ed;
}
```

### `src/app/app.ts` (unchanged)
```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
```

## Check yourself
- [ ] The screen matches `ui.svg` at wide and narrow widths.
- [ ] `notes/chain.md` has three rows and the app runs.
- [ ] No errors or warnings in terminal or console.

## Recap
- `index.html` -> `main.ts` -> `selector` -> `App`.
- Padding inside, margin outside, gap between flex children.
- `display: flex` on the parent, `width` on one child, `flex: 1` on the other.

## If something breaks
- **Sidebar above the main area.** `.shell` lacks `display: flex` or the class name is misspelled.
- **Hero is unstyled.** Class in HTML (`hero`) must match CSS (`.hero`).
- **Sidebar narrower than 220px.** `flex-shrink: 0` missing.
- **Scroll bar.** `box-sizing: border-box` missing on `.sidebar`.
- **Browser stays blank.** Look for the red error in the terminal.
