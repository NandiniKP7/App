# Day 16: Changing Lists and Objects Safely: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Signals that hold lists, status changes, favorites and sorting (see `ui.svg`). `app.ts`, `app.html`, `topic-card.*` change.

## Build it, step by step

### Step 1: `topics` becomes a signal
In `app.ts` change `topics` to `signal<Topic[]>([...STARTER_TOPICS])`, and read it as `this.topics()` in every method. Use `set` in Clear and Restore and `update` in Reverse. In `app.html` change every `topics` to `topics()`.
**You should see:** the screen exactly as yesterday.

### Step 2: `setStatus` and the three handlers
Add `setStatus`, `startTopic`, `completeTopic`, `reviewTopic`, and point the card's three listeners at them.
**You should see:** pressing `Complete` on a topic changes its badge to Done and replaces its buttons by `Review`.

### Step 3: Favorites
Add `favoriteIds` and `toggleFavorite`. In the card add `isFavorite`, `favoriteToggled` and the star button; in `app.html` bind `[isFavorite]` and `(favoriteToggled)`.
**You should see:** an outlined star on every row; pressing it fills it.

### Step 4: The count line
Extend the count line with `{{ favoriteIds().length }}` and the singular/plural word.
**You should see:** `5 topics · 1 favorite`.

### Step 5: Sort
Add `sortByTime` (copy, then sort) and the button.
**You should see:** shortest topics first; Reverse flips them.

### Step 6: Star styles
Add `.fav` and `.fav[aria-pressed='true']` to `topic-card.css`.
**You should see:** grey outline stars that turn green when set.

## Exercise solutions

### 1. Favorites without a second copy
The favorites list holds `[4]`. Complete topic 4: the topic list gets a new object with status `done`; the id list is unchanged and still correct. Had favorites held topic copies, the favorites list would still say `in-progress`: a photograph of the past. Two sentences: "Favorites hold ids because the topic lives in one place. Copies go stale."

### 2. The shallow copy trap
Wrong version: `this.topics().find(t => t.id === id)!.status = 'done'` (change in place). Press it on topic 4: the badge usually changes (Angular re-checks), but press Clear then Restore: topic 4 is **still Done**. `[...STARTER_TOPICS]` copied the array, not the objects; the object you changed is the one inside `STARTER_TOPICS`. The safe version builds `{ ...t, status }`, so `STARTER_TOPICS` is never touched.

### 3. Sort without breaking things
| Changes the array itself | Builds a new array |
|---|---|
| `push`, `pop`, `splice`, `sort`, `reverse` | `map`, `filter`, `slice`, spread |
Used: `[...list].sort((a, b) => a.minutes - b.minutes)` (copy, then sort). Sorting twice is stable because the second sort sees already sorted minutes. Sorting the array that the signal holds, without copying, would rearrange it in place and hand back the same array: the signal would not be told. And if that array were `STARTER_TOPICS` itself (for example `signal(STARTER_TOPICS)` without the copy), `Restore` would return the sorted order.

### 4. Position or identity, again
| Piece | After Sort | Why |
|---|---|---|
| Number chip | stays 1 to 5 downwards | `$index`: position |
| Ring (selected) | follows the topic | compares ids |
| Star | follows the topic | compares ids |
| Tick | follows the topic | the row is tracked by id |
| `First` / `Last` | stays on top and bottom rows | `$first`, `$last`: position |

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
      <p class="track">Selected track: <span class="badge">{{ selectedTrack() }}</span></p>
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
        <div class="card" [class]="stateOf(angularProgress)" [class.selected]="selectedTrack() === 'Angular'">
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

        <div class="card" [class]="stateOf(typescriptProgress)" [class.selected]="selectedTrack() === 'TypeScript'">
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
        <button type="button" class="secondary" [disabled]="topics().length === 0" (click)="clearList()">Clear list</button>
        <button type="button" class="secondary" (click)="restoreList()">Restore list</button>
        <button type="button" class="secondary" (click)="reverseOrder()">Reverse order</button>
        <button type="button" class="secondary" [disabled]="topics().length === 0" (click)="selectNext()">Select next</button>
        <button type="button" class="secondary" (click)="sortByTime()">Sort by time</button>
      </div>
      <p class="count-line">{{ topics().length }} {{ topics().length === 1 ? 'topic' : 'topics' }} · {{ favoriteIds().length }} {{ favoriteIds().length === 1 ? 'favorite' : 'favorites' }}</p>
      <p class="selected-line">Selected topic: {{ selectedTitle }}</p>
      <ul class="topic-list">
        @for (topic of topics(); track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {
          <li class="topic-row" [class.even]="even" [class.selected]="topic.id === selectedId()"
              [attr.aria-current]="topic.id === selectedId() ? 'true' : null">
            <span class="num" [attr.title]="'Topic ' + (i + 1) + ' of ' + count">{{ i + 1 }}</span>
            <app-topic-card
              [topicId]="topic.id"
              [name]="topic.title"
              [status]="topic.status"
              [minutes]="topic.minutes"
              [level]="topic.level"
              [isFavorite]="favoriteIds().includes(topic.id)"
              (started)="startTopic($event)"
              (completed)="completeTopic($event)"
              (reviewed)="reviewTopic($event)"
              (favoriteToggled)="toggleFavorite($event)" />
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
import { Component, signal } from '@angular/core';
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
  selectedTrack = signal('Angular');
  sessionsDone = 3;
  sessionsTotal = 76;
  angularProgress = 40;
  typescriptProgress = 100;
  angularIcon = 'icons/track-a.svg';
  typescriptIcon = 'icons/track-ts.svg';
  searchText = '';
  draftMinutes = 30;
  savedMinutes = 30;
  topics = signal<Topic[]>([...STARTER_TOPICS]);
  favoriteIds = signal<number[]>([]);
  lastAction = 'Nothing yet';
  selectedId = signal<number | null>(1);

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
    return 'Selected: ' + this.selectedTrack();
  }

  selectTrack(name: string): void {
    this.selectedTrack.set(name);
  }

  reset(): void {
    this.selectedTrack.set('Angular');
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

  get selectedTitle(): string {
    const id = this.selectedId();
    const topic = this.topics().find((t) => t.id === id);
    return topic ? topic.title : 'None';
  }

  selectNext(): void {
    const ids = this.topics().map((t) => t.id);
    if (ids.length === 0) {
      return;
    }
    const current = this.selectedId();
    const at = current === null ? -1 : ids.indexOf(current);
    this.selectedId.set(ids[(at + 1) % ids.length]);
  }

  setStatus(id: number, status: string): void {
    this.topics.update((list) => list.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  startTopic(id: number): void {
    this.setStatus(id, 'in-progress');
    this.logAction('Started', id);
  }

  completeTopic(id: number): void {
    this.setStatus(id, 'done');
    this.logAction('Completed', id);
  }

  reviewTopic(id: number): void {
    this.logAction('Reviewed', id);
  }

  toggleFavorite(id: number): void {
    this.favoriteIds.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  sortByTime(): void {
    this.topics.update((list) => [...list].sort((a, b) => a.minutes - b.minutes));
  }

  logAction(action: string, id: number): void {
    const topic = this.topics().find((t) => t.id === id);
    this.lastAction = action + ': ' + (topic ? topic.title : 'unknown topic ' + id);
  }

  clearList(): void {
    this.topics.set([]);
    this.selectedId.set(null);
  }

  restoreList(): void {
    this.topics.set([...STARTER_TOPICS]);
    this.selectedId.set(1);
  }

  reverseOrder(): void {
    this.topics.update((list) => [...list].reverse());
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

.fav {
  background: none;
  border: none;
  padding: 0 4px;
  font-size: 22px;
  line-height: 1;
  color: #5b6b73;
  cursor: pointer;
}

.fav[aria-pressed='true'] {
  color: #15965f;
}

.fav:focus-visible {
  outline: 3px solid #0e3441;
  outline-offset: 2px;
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
<button type="button" class="fav" [attr.aria-pressed]="isFavorite()" [attr.aria-label]="'Favorite ' + name()"
        (click)="favoriteToggled.emit(topicId())">{{ isFavorite() ? '★' : '☆' }}</button>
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
  isFavorite = input(false);

  started = output<number>();
  completed = output<number>();
  reviewed = output<number>();
  favoriteToggled = output<number>();
}
```

### Unchanged today
`src/app/app.css`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Complete, Clear, Restore: the original statuses return.
- [ ] `notes/day16.md` has the four answers.

## Recap
- `set` vs `update`.
- New arrays and objects only.
- A spread copy of an array is shallow.
- Favorites by id; owner changes, child announces.

## If something breaks
- **`topics.length` error.** Use `topics().length`.
- **Sort sorts the wrong list.** Copy first.
- **Badge changes but Restore keeps it.** A topic was changed in place.
- **Star does nothing.** The listener `(favoriteToggled)` or the output name is missing.
