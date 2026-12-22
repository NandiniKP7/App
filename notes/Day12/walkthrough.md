# Day 12: Your Second Component, and Handing It Data: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Extract the topic row into `TopicCard` (see `ui.svg`). New: `topic-card.ts`, `topic-card.html`, `topic-card.css`. Changed: `app.ts`, `app.html`, `app.css`.

## Build it, step by step

### Step 1: Generate
Second terminal: `ng generate component topic-card --skip-tests`.
**You should see:** `CREATE` lines for `topic-card.ts`, `topic-card.html`, `topic-card.css`. The browser does not change.

### Step 2: Declare the inputs
In `topic-card.ts` import `input` and add `name = input('');` and `status = input('todo');`.
**You should see:** no change.

### Step 3: Move the markup
Cut the checkbox, title span, `@switch` and the `@if` Start block out of the `li` in `app.html` and paste them into `topic-card.html`. Replace `topic.title` by `name()` and `topic.status` by `status()` (four places).
**You should see:** the rows in the browser lose those parts, only chip and labels remain.

### Step 4: Use it
In `app.ts` add the import line and put `TopicCard` into `imports`. In `app.html` put `<app-topic-card [name]="topic.title" [status]="topic.status" />` after the chip.
**You should see:** titles and badges are back, but unstyled and crowded.

### Step 5: Move the CSS
Cut `.topic-title`, the `.status*` rules and `.start` from `app.css`; paste them into `topic-card.css` and add the `:host` rule on top.
**You should see:** exactly yesterday's screen.

### Step 6: Compare
Reverse, Clear, Restore, tick a box. **You should see:** identical behaviour; ticked topics keep their tick when reversed.

## Exercise solutions

### 1. Who owns what?
| Piece | Owner | Reason |
|---|---|---|
| `li.topic-row` | App | must stay a direct child of `ul` |
| Number chip + tooltip | App | needs `$index` and `$count`, which exist only inside App's `@for` |
| Zebra class | App | needs `$even`; also a fact about the list |
| First / Last labels | App | position in the list |
| Checkbox | TopicCard | belongs to one topic (its label uses the name) |
| Title, badge, Start | TopicCard | describe one topic |
Hardest: the checkbox. Moving it to App would work, but then the label text would be built where the title is not shown.

### 2. Three small sabotages
| Sabotage | Where it shows | What you see |
|---|---|---|
| (a) `[nam]="topic.title"` | terminal and browser overlay | the build stops: cannot bind to `nam`, it is not a known property of `app-topic-card` |
| (b) remove `TopicCard` from `imports` | terminal | the build reports `app-topic-card` is not a known element |
| (c) `{{ name }}` instead of `{{ name() }}` | eyes only | no error; text like `[Input Signal: ...]` replaces the title (exact wording may differ: check) |

### 3. The child may not write
In `topic-card.ts` something like `this.name = 'x'` is refused by the compiler (an input cannot be reassigned), and `this.name.set('x')` does not exist on an input. Legal places to change the title: the array `topics` in `App` (the owner), or - by asking the parent through an output - Day 14.

### 4. Every state of one card
| State | name | status | Renders | Notes |
|---|---|---|---|---|
| Normal | `'Property binding'` | `'todo'` | title, To do, Start | |
| Done | `'Create the app'` | `'done'` | title, Done, no Start | |
| Empty name | `''` | `'todo'` | no title text, badge, Start | checkbox label reads just `Select ` |
| Long name | 90 characters | `'todo'` | title wraps or pushes the badge | not planned for: test it |
| Unknown | `'x'` | `'blocked'` | `Unknown` badge, Start | |
The card cannot protect itself from an empty name with a plain `input('')`. Day 13: `input.required`.

## The finished files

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

.checkin h2 {
  color: #10243a;
  margin: 32px 0 0;
}

.checkin-card {
  margin-top: 16px;
  background: #ffffff;
  border: 1px solid #d9e3e5;
  border-radius: 12px;
  padding: 20px;
  color: #10243a;
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  border: none;
  padding: 0;
  margin: 0;
}

.options legend {
  font-weight: bold;
  margin-bottom: 12px;
  padding: 0;
}

.option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 2px solid #d9e3e5;
  border-radius: 8px;
  cursor: pointer;
}

.option.checked {
  border-color: #15965f;
  background: #e3f5ed;
}

.actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
}

.save {
  background: #15965f;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-weight: bold;
  cursor: pointer;
}

.save:disabled {
  background: #9bb8b0;
  cursor: not-allowed;
}

.plan {
  margin: 0;
  font-weight: bold;
}

.topics h2 {
  color: #10243a;
  margin: 32px 0 0;
}

.tools {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.secondary {
  background: #ffffff;
  color: #15965f;
  border: 2px solid #15965f;
  border-radius: 8px;
  padding: 8px 16px;
  font-weight: bold;
  cursor: pointer;
}

.secondary:disabled {
  color: #9bb8b0;
  border-color: #9bb8b0;
  cursor: not-allowed;
}

.topic-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.topic-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #ffffff;
  border: 1px solid #d9e3e5;
  border-radius: 10px;
  color: #10243a;
}

.topic-row.even {
  background: #eef6f4;
}

.num {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #0e3441;
  color: #e3f5ed;
  font-size: 13px;
  font-weight: bold;
}

.tag {
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #5b6b73;
  border: 1px solid #d9e3e5;
  border-radius: 4px;
  padding: 2px 6px;
  background: #ffffff;
}

.count-line {
  margin: 12px 0 0;
  color: #5b6b73;
  font-size: 14px;
}

.empty {
  padding: 16px;
  color: #5b6b73;
  background: #ffffff;
  border: 1px dashed #d9e3e5;
  border-radius: 10px;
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

    <section class="checkin">
      <h2>Today's check-in</h2>
      <div class="checkin-card">
        <fieldset class="options">
          <legend>How much time do you have today?</legend>
          <label class="option" [class.checked]="draftMinutes === 15">
            <input type="radio" name="minutes" [value]="15" [(ngModel)]="draftMinutes">
            15 min
          </label>
          <label class="option" [class.checked]="draftMinutes === 30">
            <input type="radio" name="minutes" [value]="30" [(ngModel)]="draftMinutes">
            30 min
          </label>
          <label class="option" [class.checked]="draftMinutes === 60">
            <input type="radio" name="minutes" [value]="60" [(ngModel)]="draftMinutes">
            60 min
          </label>
          <label class="option" [class.checked]="draftMinutes === 0">
            <input type="radio" name="minutes" [value]="0" [(ngModel)]="draftMinutes">
            Rest day
          </label>
        </fieldset>
        <div class="actions">
          <button type="button" class="save" [disabled]="draftMinutes === savedMinutes" (click)="savePlan()">Save plan</button>
          <p class="plan">Today's plan: {{ planText }}</p>
        </div>
      </div>
    </section>

    <section class="topics">
      <h2>Topics</h2>
      <div class="tools">
        <button type="button" class="secondary" [disabled]="topics.length === 0" (click)="clearList()">Clear list</button>
        <button type="button" class="secondary" (click)="restoreList()">Restore list</button>
        <button type="button" class="secondary" (click)="reverseOrder()">Reverse order</button>
      </div>
      <p class="count-line">{{ topics.length }} {{ topics.length === 1 ? 'topic' : 'topics' }}</p>
      <ul class="topic-list">
        @for (topic of topics; track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {
          <li class="topic-row" [class.even]="even">
            <span class="num" [attr.title]="'Topic ' + (i + 1) + ' of ' + count">{{ i + 1 }}</span>
            <app-topic-card [name]="topic.title" [status]="topic.status" />
            @if (first && last) {
              <span class="tag">Only topic</span>
            } @else if (first) {
              <span class="tag">First</span>
            } @else if (last) {
              <span class="tag">Last</span>
            }
          </li>
        } @empty {
          <li class="empty">You cleared the list. Press Restore list to bring the topics back.</li>
        }
      </ul>
    </section>
  </main>
</div>
```

### `src/app/app.ts`
```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sidebar } from './sidebar';
import { TopicCard } from './topic-card';

interface Topic {
  id: number;
  title: string;
  status: string;
}

const STARTER_TOPICS: Topic[] = [
  { id: 1, title: 'Create the app', status: 'done' },
  { id: 2, title: 'The app shell', status: 'done' },
  { id: 3, title: 'Text from code', status: 'done' },
  { id: 4, title: 'Your first extra component', status: 'in-progress' },
  { id: 5, title: 'Property binding', status: 'todo' },
];

@Component({
  selector: 'app-root',
  imports: [Sidebar, FormsModule, TopicCard],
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
  draftMinutes = 30;
  savedMinutes = 30;
  topics: Topic[] = [...STARTER_TOPICS];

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

  savePlan(): void {
    this.savedMinutes = this.draftMinutes;
  }

  get planText(): string {
    return this.savedMinutes === 0
      ? 'Rest day. No study today.'
      : this.savedMinutes + ' minutes';
  }

  clearList(): void {
    this.topics = [];
  }

  restoreList(): void {
    this.topics = [...STARTER_TOPICS];
  }

  reverseOrder(): void {
    this.topics = [...this.topics].reverse();
  }
}
```

### `src/app/topic-card.css`
```css
:host {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
}

.topic-title {
  flex: 1;
}

.status {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: bold;
}

.status-done {
  background: #e3f5ed;
  color: #0f7a4d;
}

.status-progress {
  background: #fff3d6;
  color: #8a5a00;
}

.status-todo {
  background: #eef1f2;
  color: #5b6b73;
}

.status-unknown {
  background: #f4f7f6;
  color: #5b6b73;
  border: 1px dashed #5b6b73;
}

.start {
  background: #15965f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
}
```

### `src/app/topic-card.html`
```html
<input type="checkbox" class="pick" [attr.aria-label]="'Select ' + name()">
<span class="topic-title">{{ name() }}</span>
@switch (status()) {
  @case ('done') {
    <span class="status status-done">Done</span>
  }
  @case ('in-progress') {
    <span class="status status-progress">In progress</span>
  }
  @case ('todo') {
    <span class="status status-todo">To do</span>
  }
  @default {
    <span class="status status-unknown">Unknown</span>
  }
}
@if (status() !== 'done') {
  <button type="button" class="start">Start</button>
}
```

### `src/app/topic-card.ts`
```ts
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-topic-card',
  imports: [],
  templateUrl: './topic-card.html',
  styleUrl: './topic-card.css'
})
export class TopicCard {
  name = input('');
  status = input('todo');
}
```

### Unchanged today
, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg` and Day 11.
- [ ] Three components exist: `App`, `Sidebar`, `TopicCard`.
- [ ] `notes/day12.md` has the owner table, the three sabotages, the read-only note, the state table.

## Recap
- `ng generate component`, `input('')`, `name()`, `[name]="..."`, `imports`.
- Pieces about one topic move; pieces about the list stay.
- CSS and markup move together; `:host` styles the tag.

## If something breaks
- **`app-topic-card` is not a known element.** Add `TopicCard` to `imports`.
- **Can't bind to `name`.** Input name differs between parent and child.
- **`[Input Signal: ...]` shows.** Brackets missing: `name()`.
- **No colours on badges.** CSS not moved.
- **The card row is a narrow strip.** `:host { display: flex; flex: 1; }` missing.
- **Terminal says the files are in a `topic-card` folder.** Fix the import path in `app.ts`.
