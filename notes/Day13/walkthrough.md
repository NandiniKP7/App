# Day 13: Inputs With Rules: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Typed, required, aliased and transformed inputs on the card, and two new fields on every topic (see `ui.svg`). `app.ts`, `app.html`, `topic-card.*` change.

## Build it, step by step

### Step 1: Widen the data
In `app.ts` add `minutes: number;` and `level: string;` to `interface Topic`, then give each of the five starter topics both values (finished file below).
**You should see:** no change on screen (the template ignores them yet).

### Step 2: Rewrite the inputs
In `topic-card.ts` add the `normaliseStatus` function, make `name` required, add the transform to `status`, and add `minutes` and `difficulty`.
**You should see:** no change on screen: your parent already passes `[name]`. (Any card without a name would now stop the build.)

### Step 3: Show the second line
In `topic-card.html` wrap the title in `span.topic-main` and add the `span.meta` line.
**You should see:** `No estimate · Easy` under every title (the parent does not pass minutes or level yet, so the defaults show).

### Step 4: Bind from the parent
In `app.html` add `[minutes]="topic.minutes" [level]="topic.level"` to the card tag.
**You should see:** `30 min · Easy`, `45 min · Medium`, and so on.

### Step 5: Style
Replace the old `.topic-title { flex: 1 }` rule by `.topic-main` and `.meta` in `topic-card.css`.
**You should see:** the title with a small grey line below; badge and button stay on the right.

### Step 6: Sabotage
Remove `[name]`, check the terminal, put it back.
**You should see:** an error that the required input `name` is missing, then a clean build.

## Exercise solutions

### 1. Required or default?
| Input | Rule | Default | Why |
|---|---|---|---|
| `name` | required | none | a row without a title is a bug |
| `status` | default | `'todo'` | nobody started it: the honest assumption |
| `minutes` | default | `0` | shows `No estimate` |
| `difficulty` | default | `'Easy'` | convenient, but see exercise 4 |
Experiment: without `[name]` the build stops; without `[status]` the card shows `To do` and Start. With a default `'Untitled'` for `name`, blank-title rows would pass quietly.

### 2. One name outside, another inside
Rename `difficulty` to, for example, `levelText` in `topic-card.ts` and `topic-card.html`. `app.html` keeps `[level]="topic.level"` because the alias fixes the public name. Good use: a public name that many parents already use. Smell: two names for the same thing in a small app where renaming everywhere is easy.

### 3. Clean it where?
Three places: (a) the data array (fix the source), (b) the parent's binding (`[status]="topic.status.trim().toLowerCase()"`), (c) the card's transform. Chosen: (c), once, and it protects every parent. What it hides: the dirty data is never reported. A careful variant also logs a warning in development (later days).

### 4. What does the second line say?
| Value | Line |
|---|---|
| `30` | `30 min · Easy` |
| `0` | `No estimate · Easy` |
| `-15` | `No estimate · Easy` (not greater than 0) |
| attribute text `abc` | `No estimate · Easy` (becomes NaN, which is not greater than 0) |
A default difficulty of `Easy` can mislead: a hard topic with no level would look easy. If that matters, make `level` required; the cost is more work for every parent. Keep the choice and the reason in the notes.

## The finished files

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
            <app-topic-card [name]="topic.title" [status]="topic.status" [minutes]="topic.minutes" [level]="topic.level" />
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
  minutes: number;
  level: string;
}

const STARTER_TOPICS: Topic[] = [
  { id: 1, title: 'Create the app', status: 'done', minutes: 30, level: 'Easy' },
  { id: 2, title: 'The app shell', status: 'done', minutes: 45, level: 'Easy' },
  { id: 3, title: 'Text from code', status: 'done', minutes: 30, level: 'Easy' },
  { id: 4, title: 'Your first extra component', status: 'in-progress', minutes: 45, level: 'Medium' },
  { id: 5, title: 'Property binding', status: 'todo', minutes: 60, level: 'Medium' },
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

.topic-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta {
  font-size: 12px;
  color: #5b6b73;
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
<span class="topic-main">
  <span class="topic-title">{{ name() }}</span>
  <span class="meta">{{ minutes() > 0 ? minutes() + ' min' : 'No estimate' }} · {{ difficulty() }}</span>
</span>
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
import { Component, input, numberAttribute } from '@angular/core';

function normaliseStatus(value: string): string {
  return value.trim().toLowerCase();
}

@Component({
  selector: 'app-topic-card',
  imports: [],
  templateUrl: './topic-card.html',
  styleUrl: './topic-card.css'
})
export class TopicCard {
  name = input.required<string>();
  status = input('todo', { transform: normaliseStatus });
  minutes = input(0, { transform: numberAttribute });
  difficulty = input('Easy', { alias: 'level' });
}
```

### Unchanged today
`src/app/app.css`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Missing `[name]` stops the build.
- [ ] `notes/day13.md` has the input table, alias note, cleaning places, second-line table.

## Recap
- `input<T>()`, default, `input.required<T>()`, `transform`, `alias`.
- `numberAttribute` for text attributes.
- Required when no default is honest.

## If something breaks
- **Required input `name` ... missing.** Add `[name]="..."` to every card.
- **Badge is Unknown for `DONE`.** The transform is not applied; check `{ transform: normaliseStatus }`.
- **`level` unknown property.** The alias text must match the parent's binding.
- **`NaN min`.** A non-number reached `minutes` and the line prints it; guard with the greater-than-zero check.
