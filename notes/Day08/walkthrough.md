# Day 08: Reacting to the User: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Select a track, search, reset (see `ui.svg`). `app.ts`, `app.html`, `app.css` change.

## Build it, step by step

### Step 1: A first click
In `app.ts` add the method `selectTrack(name: string): void { this.selectedTrack = name; }`. In `app.html` temporarily add `(click)="selectTrack('TypeScript')"` to the TypeScript `div.card`.
**You should see:** clicking anywhere on the TypeScript card moves the green border and the hero badge to TypeScript. (This first version is the "div" version; Exercise 4 improves it.)

### Step 2: The message (and its trap)
Add a `message = 'Selected: Angular';` property and `<p class="message">{{ message }}</p>` after the cards. Update it inside `selectTrack`.
**You should see:** the line follows the clicks. Now add `reset()` that only resets `selectedTrack`: the border goes back but the line stays on TypeScript. That is the lie (Exercise 1).

### Step 3: One source of truth
Delete the `message` property; add the getter `get message()` instead. Both the border and the line now come from `selectedTrack`.
**You should see:** they can never disagree.

### Step 4: Search box
Add `searchText`, `onSearch($event)` and the toolbar markup.
**You should see:** typing updates the line under the box.

### Step 5: Reset clears the box
Add `[value]="searchText"` to the input and `searchText = ''` to `reset()`.
**You should see:** Reset clears box and line.

### Step 6: Keyboard-friendly titles
Replace the `div` handler by the `h3 > button.select` structure (finished file below) and add the CSS.
**You should see:** Tab stops on each title with a green ring; Enter and Space select.

## Exercise solutions

### 1. The tile that lies
Two variables (`selectedTrack`, `message`) held one fact. A reset that touched only one left them different. Solution: delete `message` as stored data and derive it with a getter.

### 2. The box obeys the data
`[value]="searchText"` makes the class the source of what the box shows. After `reset()` sets `searchText = ''`, the box shows nothing.

### 3. Clicking the selected card again
Option A (chosen): stays selected; no code needed; hero and line stay valid. Option B: deselect; needs a value for "nothing selected" (`''`), and the hero badge and message need a wording for it. Note both in `notes/day08.md`.

### 4. Keyboard first
```html
<h3 class="card-head">
  <button type="button" class="select" (click)="selectTrack('Angular')">
    <img class="icon" [src]="angularIcon" alt="">
    <span>Angular</span>
  </button>
</h3>
```
A real button is focusable, reacts to Enter and Space, and is announced as a button. `.select:focus-visible` shows the ring only for keyboard focus.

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
  searchText = '';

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

  get message(): string {
    return 'Selected: ' + this.selectedTrack;
  }

  selectTrack(name: string): void {
    this.selectedTrack = name;
  }

  reset(): void {
    this.selectedTrack = 'Angular';
    this.searchText = '';
  }

  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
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
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search topics"
               aria-label="Search topics" [value]="searchText" (input)="onSearch($event)">
        <button type="button" class="reset" (click)="reset()">Reset</button>
      </div>
      <p class="search-line">{{ searchText === '' ? 'Type to search' : 'Searching for: ' + searchText }}</p>
      <div class="cards">
        <div class="card" [class]="stateOf(angularProgress)" [class.selected]="selectedTrack === 'Angular'">
          <h3 class="card-head">
            <button type="button" class="select" (click)="selectTrack('Angular')">
              <img class="icon" [src]="angularIcon" alt="">
              <span>Angular</span>
            </button>
          </h3>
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
          <h3 class="card-head">
            <button type="button" class="select" (click)="selectTrack('TypeScript')">
              <img class="icon" [src]="typescriptIcon" alt="">
              <span>TypeScript</span>
            </button>
          </h3>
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
      <p class="message">{{ message }}</p>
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

.card.in-progress .percent {
  color: #15965f;
}

.card.complete .percent {
  color: #5b6b73;
}

.card.not-started h3 {
  color: #5b6b73;
}

.card .select {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 0;
  background: none;
  border: none;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.card .select:focus-visible {
  outline: 3px solid #15965f;
  outline-offset: 4px;
  border-radius: 6px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.search {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #d9e3e5;
  border-radius: 8px;
  font-size: 15px;
}

.reset {
  background: #ffffff;
  color: #15965f;
  border: 2px solid #15965f;
  border-radius: 8px;
  padding: 8px 20px;
  font-weight: bold;
  cursor: pointer;
}

.search-line,
.message {
  color: #5b6b73;
  font-size: 14px;
}
```

### `src/app/sidebar.*`, `src/styles.css`, `public/icons/`
Unchanged.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Border, hero badge and message always agree.
- [ ] Type then Reset clears the box and the line.
- [ ] Tab + Enter selects a track.

## Recap
- `(event)` listens, `[prop]` sets; events change state, state changes the view.
- One source of truth, derived values as getters.
- Clickable = `button`.

## If something breaks
- **Click does nothing.** The method name differs from the template; check the console.
- **Terminal: `value` does not exist on `EventTarget`.** Add `as HTMLInputElement`.
- **The Continue buttons look like titles or titles look green.** The `.card .select` rule is missing or placed before `.card button`; keep it last.
- **No focus ring.** An `outline: none` is hiding it.
