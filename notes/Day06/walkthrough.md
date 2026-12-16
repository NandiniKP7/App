# Day 06: Binding to Properties: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
A `My Learning` section with two track cards under the hero (see `ui.svg`). Only `app.ts`, `app.html` and `app.css` change.

## Build it, step by step

### Step 1: Data and methods
Add `angularProgress`, `typescriptProgress`, `clamp` and `isComplete` to `app.ts` (finished file below).
**You should see:** no change on screen.

### Step 2: The first card (static)
In `app.html`, after the hero's closing `</div>` and inside `<main>`, add the section with the first card. Use `{{ }}` for the title only.
**You should see:** unstyled text: `My Learning`, `Angular`, `% complete`, a button.

### Step 3: Bind the bar
`<div class="bar"><div class="bar-fill" [style.width.%]="clamp(angularProgress)"></div></div>`
**You should see:** nothing yet (no CSS), but DevTools shows `style="width: 40%;"` on `.bar-fill`.

### Step 4: Second card, button and CSS
Copy the card for TypeScript, bind `[disabled]` on both buttons, then add the CSS (finished file below).
**You should see:** two cards side by side, the Angular bar 40% full with a green `Continue`; TypeScript full, grey `Completed`.

### Step 5: Test
Set `angularProgress` to 100, then 130, then -5. Set `selectedTrack` to `'TypeScript'`. Put the values back to 40 and `'Angular'`.

## Exercise solutions

### 1. The `disabled="false"` trap
A test button `<button disabled="false">x</button>` is disabled (the attribute is present). `<button [disabled]="false">x</button>` is enabled. Keep neither in the app; the notes hold the proof.

### 2. 130 and -5
```ts
clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}
```
Used by the bar, the percent text and `isComplete`, so 130 behaves as 100.

### 3. The selected card
```html
<div class="card" [class.selected]="selectedTrack === 'Angular'">
```
`.card` has the 2px border in the ordinary colour; `.selected` changes only `border-color`, so nothing moves. With `selectedTrack = 'React'` no card is selected: acceptable for now, a decision to note.

### 4. Complete means complete
```ts
isComplete(value: number): boolean {
  return this.clamp(value) === 100;
}
```
```html
<button [disabled]="isComplete(angularProgress)">{{ isComplete(angularProgress) ? 'Completed' : 'Continue' }}</button>
```
The rule exists once.

## The finished files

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
  angularProgress = 40;
  typescriptProgress = 100;

  clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
  }

  isComplete(value: number): boolean {
    return this.clamp(value) === 100;
  }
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

    <section class="learning">
      <h2>My Learning</h2>
      <div class="cards">
        <div class="card" [class.selected]="selectedTrack === 'Angular'">
          <h3>Angular</h3>
          <div class="bar">
            <div class="bar-fill" [style.width.%]="clamp(angularProgress)"></div>
          </div>
          <p class="percent">{{ clamp(angularProgress) }}% complete</p>
          <button [disabled]="isComplete(angularProgress)">
            {{ isComplete(angularProgress) ? 'Completed' : 'Continue' }}
          </button>
        </div>

        <div class="card" [class.selected]="selectedTrack === 'TypeScript'">
          <h3>TypeScript</h3>
          <div class="bar">
            <div class="bar-fill" [style.width.%]="clamp(typescriptProgress)"></div>
          </div>
          <p class="percent">{{ clamp(typescriptProgress) }}% complete</p>
          <button [disabled]="isComplete(typescriptProgress)">
            {{ isComplete(typescriptProgress) ? 'Completed' : 'Continue' }}
          </button>
        </div>
      </div>
    </section>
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

.learning h2 {
  color: #10243a;
  margin: 32px 0 0;
}

.cards {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}

.card {
  flex: 1;
  background: #ffffff;
  border: 2px solid #d9e3e5;
  border-radius: 12px;
  padding: 20px;
  color: #10243a;
}

.card.selected {
  border-color: #15965f;
}

.card h3 {
  margin: 0 0 12px;
}

.bar {
  height: 10px;
  background: #e3f5ed;
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: #15965f;
}

.percent {
  color: #5b6b73;
  font-size: 14px;
}

.card button {
  background: #15965f;
  color: white;
  border: none;
  padding: 10px 20px;
}

.card button:disabled {
  background: #9bb8b0;
  cursor: not-allowed;
}
```

### `src/app/sidebar.*`, `src/styles.css`
Unchanged from Day 05.

## Check yourself
- [ ] Screen matches `ui.svg` (Angular selected, 40%; TypeScript 100%, disabled).
- [ ] `angularProgress = 100` disables the first button with no HTML edit.
- [ ] 130 and -5 are handled.

## Recap
- `[prop]="expr"` for values that change; `[style.width.%]`, `[class.x]`, `[disabled]`.
- `disabled="false"` still disables.
- No `Math` in templates: write a method.

## If something breaks
- **Terminal: `clamp` is not a function.** The method name differs between `app.ts` and `app.html`.
- **Bar always full or empty.** `.bar-fill` needs `height: 100%` and `.bar` a height.
- **Both buttons grey.** `isComplete` returns true for both: check the numbers.
- **Cards stack.** `.cards` lost `display: flex`.
