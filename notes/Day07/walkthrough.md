# Day 07: Images, States and Accessibility: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Icons, a state class and an accessible progress bar on each card (see `ui.svg`). `app.ts`, `app.html`, `app.css` change.

## Build it, step by step

### Step 1: Put the icons in `public/`
Create `learnbuddy/public/icons/` and copy `track-a.svg` and `track-ts.svg` from `Day07/assets/`.
**You should see:** nothing yet. Test: open `http://localhost:4200/icons/track-a.svg` in the browser: a mint circle with `A`.

### Step 2: Properties and method
Add `angularIcon`, `typescriptIcon` and `stateOf` to `app.ts`.
**You should see:** no change.

### Step 3: Icon in the card head
In each card, wrap the title: `<div class="card-head"><img class="icon" [src]="angularIcon" alt=""><h3>Angular</h3></div>`.
**You should see:** a big unstyled icon (48px) next to or above the title.

### Step 4: State and bar
Add `[class]="stateOf(angularProgress)"` to `.card` and the `role` + `aria-*` attributes to `.bar` (same for TypeScript).
**You should see:** in DevTools the card has classes `card in-progress selected`; the bar has `aria-valuenow="40"`.

### Step 5: CSS
Add `.card-head`, `.icon`, change `.card h3`, add the three state rules (finished file below).
**You should see:** icon (36px) beside the title; the percent line green on Angular, grey on TypeScript.

### Step 6: Test
Set `angularProgress` to 0, 100, 130 and look at the classes in DevTools. Put it back to 40.

## Exercise solutions

### 1. Break the path
With `icons/track-a.svgg` the image shows the broken-image symbol. In Network (filter: Img) the request is for `.../icons/track-a.svgg`; check the **Status** and the **Type**: a dev server may answer with the app's own page (type `document`) instead of a plain 404, which is why the image stays broken even though the request may look "successful". The fix: compare the request address with the file in `public/icons/`.

### 2. What does the icon say?
Both icons: `alt=""`. The title next to the icon says the same thing; announcing "icon" adds noise. If an icon stood alone, it would need real text (for example `alt="Angular track"`).

### 3. The bar speaks
Fixed: `role`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label`. Changing: `[attr.aria-valuenow]="clamp(angularProgress)"`. At 130 the value reported is 100 because it uses `clamp`.

### 4. One rule for three states
`stateOf` returns a word, and `[class]="stateOf(...)"` applies it. 0 -> `not-started`, 40 -> `in-progress`, 100 or 130 -> `complete` (the method clamps first, so 130 counts as complete).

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
  angularIcon = 'icons/track-a.svg';
  typescriptIcon = 'icons/track-ts.svg';

  clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
  }

  isComplete(value: number): boolean {
    return this.clamp(value) === 100;
  }

  stateOf(value: number): string {
    const v = this.clamp(value);
    if (v === 0) return 'not-started';
    if (v === 100) return 'complete';
    return 'in-progress';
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
        <div class="card" [class]="stateOf(angularProgress)" [class.selected]="selectedTrack === 'Angular'">
          <div class="card-head">
            <img class="icon" [src]="angularIcon" alt="">
            <h3>Angular</h3>
          </div>
          <div class="bar" role="progressbar"
               aria-valuemin="0" aria-valuemax="100"
               [attr.aria-valuenow]="clamp(angularProgress)"
               aria-label="Angular progress">
            <div class="bar-fill" [style.width.%]="clamp(angularProgress)"></div>
          </div>
          <p class="percent">{{ clamp(angularProgress) }}% complete</p>
          <button [disabled]="isComplete(angularProgress)">
            {{ isComplete(angularProgress) ? 'Completed' : 'Continue' }}
          </button>
        </div>

        <div class="card" [class]="stateOf(typescriptProgress)" [class.selected]="selectedTrack === 'TypeScript'">
          <div class="card-head">
            <img class="icon" [src]="typescriptIcon" alt="">
            <h3>TypeScript</h3>
          </div>
          <div class="bar" role="progressbar"
               aria-valuemin="0" aria-valuemax="100"
               [attr.aria-valuenow]="clamp(typescriptProgress)"
               aria-label="TypeScript progress">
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

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.icon {
  width: 36px;
  height: 36px;
}

.card h3 {
  margin: 0;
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

.card.in-progress .percent {
  color: #15965f;
}

.card.complete .percent {
  color: #5b6b73;
}

.card.not-started h3 {
  color: #5b6b73;
}
```

### `public/icons/`
`track-a.svg` and `track-ts.svg` (copied from `Day07/assets/`).

### `src/app/sidebar.*`, `src/styles.css`
Unchanged.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] In DevTools each card has exactly one state class.
- [ ] The Accessibility pane shows a progress bar with a value.

## Recap
- `[src]`, `[class]`, `[attr.x]`.
- `public/` files are addressed without a leading slash.
- `alt` decided; bar = role + range + value + label.

## If something breaks
- **Broken icon.** Folder name, file name or case differ from `public/icons/`.
- **Terminal: `stateOf` not found.** Method name mismatch.
- **Card lost the `card` look when state added.** The static `class="card"` must stay next to `[class]`.
- **Percent not coloured.** The state words in CSS (`in-progress`) must match `stateOf` exactly.
