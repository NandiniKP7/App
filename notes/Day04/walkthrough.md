# Day 04: Your First Extra Component: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
`Sidebar` becomes its own component; the screen looks the same (see `ui.svg`).

## Build it, step by step

### Step 1: Generate the component
Keep `ng serve` running. Open a **second** terminal in `learnbuddy` and type:
```
ng generate component sidebar --skip-tests
```
**You should see:** lines `CREATE src/app/sidebar.ts`, `sidebar.html`, `sidebar.css`. The browser does not change yet.

### Step 2: Move the markup
Cut the whole `<aside class="sidebar"> ... </aside>` block out of `app.html` and paste it into `sidebar.html` (replace the generated text). In `sidebar.html` change `{{ title }}` to the plain text `❖ LearnBuddy` (the sidebar cannot read `App`'s properties).
**You should see:** the sidebar disappears from the browser (nothing is using the component yet).

### Step 3: Move the CSS
Cut the rules `.sidebar`, `.brand`, `.sidebar ul`, `.sidebar li` from `app.css` into `sidebar.css`. Add `:host { display: flex; flex-shrink: 0; }` at the top and the hover rule at the end. Remove `flex-shrink: 0` from `.sidebar` if you want (the host now carries it; the finished file below has it removed).
**You should see:** nothing on screen yet.

### Step 4: Use the component
In `app.ts` add `import { Sidebar } from './sidebar';` and `imports: [Sidebar]`. In `app.html` put `<app-sidebar />` where the aside was.
**You should see:** the sidebar is back, full height, same look. If the teal stops halfway, check `:host`.

### Step 5: Header and button hover
Wrap the pill, `h1` and tagline in `<header> ... </header>`. Add `.hero button:hover` to `app.css`.
**You should see:** the hero looks the same; the green button gets darker on hover with a hand cursor; menu items light up on hover.

## Exercise solutions

### 1. Zero visual change
`<app-sidebar>` is an unknown tag, so the browser treats it as `inline`. As a flex item it becomes block-like, but the `aside` inside it only grows to its content. `:host { display: flex; }` makes the host a flex container, so the `aside` stretches to the full height. `flex-shrink: 0` on the host keeps the 220px at narrow widths.

### 2. Forget the import
Removing `Sidebar` from `imports` gives an error of the kind `'app-sidebar' is not a known element` that mentions `@Component.imports`. (Copy your exact text into the notes.) Fix: `imports: [Sidebar]`. Two edits because there are two jobs: the TypeScript `import` line makes the name `Sidebar` known to the file; the `imports` entry tells **this template** it may use that component.

### 3. What moves, what stays
| Piece | Result | Why |
|---|---|---|
| `aside` markup | Moved | Only the sidebar shows it |
| `.sidebar`, `.brand`, `.sidebar ul`, `.sidebar li` | Moved | Only used by that markup |
| `.shell`, `.main`, `.hero*`, `.pill`, `.badge` | Stayed | Layout and hero belong to `App` |
| the seven properties | Stayed | The hero uses them; the sidebar uses none |
Rule for next time: if nothing outside the piece uses it, it moves with the piece.

### 4. Button hover
```css
.hero button:hover {
  background: #0f7a4d;
  cursor: pointer;
}
```
In `sidebar.css` this would do nothing: the button is not in the sidebar's template, and each component's CSS only reaches its own elements.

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
}
```

### `src/app/sidebar.html`
```html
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
```

### `src/app/sidebar.css`
```css
:host {
  display: flex;
  flex-shrink: 0;
}

.sidebar {
  width: 220px;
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

.sidebar li:hover {
  background: #14485a;
  color: white;
  cursor: pointer;
}
```

### `src/app/app.ts`
```ts
import { Component } from '@angular/core';
import { Sidebar } from './sidebar';

@Component({
  selector: 'app-root',
  imports: [Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  todayLabel = 'Tuesday, 8 December 2026';
  selectedTrack = 'Angular';
  sessionsDone = 3;
  sessionsTotal = 76;
}
```

### `src/app/app.html`
```html
<div class="shell">
  <app-sidebar />

  <main class="main">
    <div class="hero">
      <header>
        <span class="pill">{{ todayLabel }}</span>
        <h1>{{ title }}</h1>
        <p>{{ tagline }}</p>
      </header>
      <p class="welcome">Welcome back, <strong>{{ learnerName }}</strong></p>
      <p class="track">Selected track: <span class="badge">{{ selectedTrack }}</span></p>
      <p class="progress-line">{{ sessionsDone }} of {{ sessionsTotal }} sessions done</p>
      <p class="left">{{ sessionsTotal - sessionsDone }} sessions left</p>
      <p class="caps">Name in capitals: {{ learnerName.toUpperCase() }} ({{ learnerName.length }} letters)</p>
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

.hero button:hover {
  background: #0f7a4d;
  cursor: pointer;
}

.hero a {
  color: #e3f5ed;
}

.pill {
  display: inline-block;
  background: #e3f5ed;
  color: #0e3441;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.badge {
  display: inline-block;
  background: #15965f;
  color: white;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.hero .welcome strong {
  color: white;
}

.hero .progress-line {
  color: white;
  font-weight: bold;
}
```

## Check yourself
- [ ] Looks identical to Day 03 when the mouse is away.
- [ ] `app.css` has no sidebar rules; `sidebar.css` has them.
- [ ] Exactly two components: `App` and `Sidebar`.
- [ ] `notes/day04.md` has the error text and the table.

## Recap
- Component = class + template + styles; `selector` is the tag; `imports` allows its use.
- Everything private to the sidebar moved with it.
- `:host` styles the component's own tag.

## If something breaks
- **`'app-sidebar' is not a known element`.** Add `Sidebar` to `imports` in `app.ts`.
- **Cannot find module `./sidebar`.** The file name or the import path differs; the CLI creates `sidebar.ts` in `src/app/`.
- **Teal stops halfway.** `:host { display: flex; }` is missing.
- **Sidebar has no styling.** Its CSS is still in `app.css`.
- **Brand text missing.** `{{ title }}` was left in `sidebar.html`; type the text.
