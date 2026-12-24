# Day 14: The Card Talks Back: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Buttons on the card that announce to `App`, and a log line (see `ui.svg`). `app.ts`, `app.html`, `app.css`, `topic-card.*` change.

## Build it, step by step

### Step 1: The id input
In `topic-card.ts` add `topicId = input.required<number>();`; in `app.html` add `[topicId]="topic.id"`.
**You should see:** no change.

### Step 2: The outputs
Import `output` and declare `started`, `completed`, `reviewed` as `output<number>()`.
**You should see:** no change.

### Step 3: The buttons
In `topic-card.html` replace the Start block by the `@if ... @else` with `Start`, `Complete`, `Review`, each calling `...emit(topicId())` and carrying an `aria-label`.
**You should see:** two buttons on unfinished rows, one on finished rows. Pressing does nothing yet.

### Step 4: Listen
In `app.html` add `(started)`, `(completed)`, `(reviewed)` to the card tag, each calling `logAction`.
**You should see:** still nothing visible; the method does not exist yet (the terminal complains).

### Step 5: The method and the line
In `app.ts` add `lastAction` and `logAction`; in `app.html` add the `p.action-line` after the list.
**You should see:** `Last action: Nothing yet`; pressing a button changes it.

### Step 6: Style
Add `.complete, .review` and the focus rules to `topic-card.css`, `.action-line` to `app.css`.
**You should see:** outlined secondary buttons of the same height as `Start`.

## Exercise solutions

### 1. Whose `$event`?
| Listener | `typeof $event` | Content |
|---|---|---|
| `(started)="..."` on the card | `number` | the id passed to `emit` |
| `(click)="..."` on a plain button | `object` | the browser's mouse event |
The place decides: for a component output it is the emitted payload, for a DOM event the browser's event. The app shows titles because `logAction` looks the id up in `topics`.

### 2. Who may change the badge?
1. The card keeps its own `done` flag: two sources of truth. After Clear and Restore the card is rebuilt from the array and the flag is gone.
2. The card assigns to its input: not allowed (read-only).
3. The card announces, `App` changes the topic's data, the new status flows down again.
Build (3). Today only the announcement exists; the data change arrives on Day 16.

### 3. How much goes in the message?
Emitting `'4'` instead of `4` fails: argument of type string is not assignable to number.
| Design | Gain | Cost |
|---|---|---|
| Separate outputs, id payload | simple listeners, each name is one meaning | the card needs `topicId` |
| One output, object `{ id, action }` | one listener | every listener must unpack and check the action text |
| No payload, parent writes the id in its listener (`(started)="logAction('Started', topic.id)"`) | the card needs no id | only works inside a loop the parent controls; the card is less self-explanatory |
Kept: separate outputs with the id.

### 4. The silent output
With the `(completed)` listener removed, `Complete` does nothing and no message appears. Test idea: click `Complete` on topic 4, assert the visible line reads `Last action: Completed: Your first extra component`. It fails if the listener is missing, whatever the reason.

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

.action-line {
  margin: 12px 0 0;
  color: #5b6b73;
  font-size: 14px;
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
            <app-topic-card
              [topicId]="topic.id"
              [name]="topic.title"
              [status]="topic.status"
              [minutes]="topic.minutes"
              [level]="topic.level"
              (started)="logAction('Started', $event)"
              (completed)="logAction('Completed', $event)"
              (reviewed)="logAction('Reviewed', $event)" />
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
      <p class="action-line">Last action: {{ lastAction }}</p>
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
  lastAction = 'Nothing yet';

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

  logAction(action: string, id: number): void {
    const topic = this.topics.find((t) => t.id === id);
    this.lastAction = action + ': ' + (topic ? topic.title : 'unknown topic ' + id);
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

.complete,
.review {
  background: #ffffff;
  color: #15965f;
  border: 2px solid #15965f;
  border-radius: 6px;
  padding: 6px 14px;
  font-weight: bold;
  cursor: pointer;
}

.start:focus-visible,
.complete:focus-visible,
.review:focus-visible {
  outline: 3px solid #0e3441;
  outline-offset: 2px;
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
  <button type="button" class="start" [attr.aria-label]="'Start ' + name()"
          (click)="started.emit(topicId())">Start</button>
  <button type="button" class="complete" [attr.aria-label]="'Complete ' + name()"
          (click)="completed.emit(topicId())">Complete</button>
} @else {
  <button type="button" class="review" [attr.aria-label]="'Review ' + name()"
          (click)="reviewed.emit(topicId())">Review</button>
}
```

### `src/app/topic-card.ts`
```ts
import { Component, input, numberAttribute, output } from '@angular/core';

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
  topicId = input.required<number>();
  name = input.required<string>();
  status = input('todo', { transform: normaliseStatus });
  minutes = input(0, { transform: numberAttribute });
  difficulty = input('Easy', { alias: 'level' });

  started = output<number>();
  completed = output<number>();
  reviewed = output<number>();
}
```

### Unchanged today
, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Each button names the right topic, also after Reverse.
- [ ] `notes/day14.md` has the four answers.

## Recap
- `output<T>()`, `emit`, `(name)="..."`, `$event` = payload.
- Inputs down, events up; the owner decides.

## If something breaks
- **Nothing happens on press.** Listener missing or its name differs from the output.
- **Required input `topicId`.** Add `[topicId]="topic.id"`.
- **`logAction` not found.** Method missing in `App`.
- **Text instead of title.** The topic was not found; check ids.
