# Day 23: Showing Data Nicely: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Real dates and five pipes in the hero, the search line and the selected line (see `ui.svg`). Changed: `app.ts`, `app.html`. Nothing else.

## Build it, step by step

### Step 1: Dates instead of text
In `app.ts` replace `todayLabel` with `today = new Date(2026, 11, 8);` and add `lastStudied: Date | null = new Date(2026, 11, 7, 18, 30);`.
**You should see:** the terminal reports that `todayLabel` does not exist (the template still uses it). Good: the compiler found the one place to change.

### Step 2: Import the pipes
Import `DatePipe`, `LowerCasePipe`, `TitleCasePipe` and `UpperCasePipe` from `@angular/common` and add them to the component's `imports` list.
**You should see:** no change yet.

### Step 3: The pill
In `app.html` replace the pill's text with a `time` element: `[attr.datetime]` from `today | date:'yyyy-MM-dd'`, visible text from `today | date:'EEEE, d MMMM y'`.
**You should see:** `Tuesday, 8 December 2026`, exactly as before. In Elements the `time` tag shows `datetime="2026-12-08"`.

### Step 4: The studied line
Add `Last studied:` with the `@if (lastStudied) { ... } @else { not yet }` shape, using `date:'EEE d MMM, h:mm a'` for the visible text.
**You should see:** `Last studied: Mon 7 Dec, 6:30 PM` under the sessions lines.

### Step 5: The capitals line
Replace `learnerName.toUpperCase()` with `learnerName | uppercase`.
**You should see:** `Name in capitals: NANDINI (7 letters)`, unchanged.

### Step 6: The search line
Write `'Searching for: ' + searchText | lowercase` first, without brackets. Type `AnGuLar`.
**You should see:** the **whole** line in lower case (`searching for: angular`, and `type to search` when the box is empty), because the pipe applies to everything before it. Add brackets around `searchText | lowercase`.
**You should see:** `Searching for: angular`; the box still shows `AnGuLar`.

### Step 7: The selected line
Apply `titlecase` to `selectedTitle()`.
**You should see:** `Selected topic: Create The App`. The browser tab and the console still say `Create the app`.

## Exercise solutions

### 1. A format lab
For `lastStudied` (Monday 7 December 2026, 18:30) in US English:
| Format | Result | Note |
|---|---|---|
| `'d/M/yy'` | `7/12/26` | day first because you wrote it so |
| `'dd MMM yyyy'` | `07 Dec 2026` | two-digit day |
| `'MMMM'` | `December` | wide month |
| `'MM'` | `12` | month number |
| `'mm'` | `30` | **minutes**, not the month |
| `'EEE'` / `'EEEE'` | `Mon` / `Monday` | |
| `'h:mm a'` / `'HH:mm'` | `6:30 PM` / `18:30` | 12-hour with period, 24-hour |
| `'shortDate'` | `12/7/26` | **US order**: month first |
| `'yyyy'` / `'YYYY'` | `2026` / `2026` | equal here; try a date near 1 January: `new Date(2027, 0, 1)` should give `2027` and (expected) `2026` for `YYYY`, the ISO week-numbering year; check what you see |
A reader of `07-30-2026` guesses 7 July if they are used to day-first order; formats are a communication choice, not only a technical one.

### 2. Display only
After typing `AnGuLar`: box `AnGuLar`, line `Searching for: angular`, `searchText` still `AnGuLar`. After `Reset` both are empty. If you had lowercased inside `onSearch`, you could no longer show the original text (for example to echo it back, or to compare case-sensitively later). `titlecase` helps on `create the app` (becomes `Create The App`) and hurts on `Using the DOM`: it also lowercases the rest of each word, giving `Using The Dom`.

### 3. Break the imports
Missing class in `imports`: the build stops with a message like `NG8004: No pipe found with name 'date'`, pointing at the template line. Misspelled name (`dat`): the **same kind** of message with `'dat'`. Both are build errors in the terminal (and the browser overlay while `ng serve` runs); the page does not update until fixed. The difference is only what you compare against: if the name in the message matches a real pipe, the import is missing; if it does not, the name is misspelled. (Wording and number can change between versions; check angular.dev, error reference.)

### 4. Missing and invalid dates
| Value | What the `date` pipe does |
|---|---|
| `null` or `undefined` | gives nothing: the screen shows blank |
| `'soon'` (text that is not a date) | throws an invalid-argument error (code `NG02100`, wording may vary); the console shows it and the binding stops working |
| a number such as `0` | treated as milliseconds since 1970 (1 January 1970) |
That is why `lastStudied` is typed `Date | null` and the template says `not yet` for no value: friendlier than an empty label, and the compiler now forces every user of the property to think about `null`.

## The finished files

### `src/app/app.ts`
```ts
import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sidebar } from './sidebar';
import { TopicCard } from './topic-card';
import { SubtopicToggle } from './subtopic.model';
import { Topic, TopicStatus } from './topic.model';

const STARTER_TOPICS: Topic[] = [
  {
    id: 1, title: 'Create the app', status: 'done', minutes: 30, level: 'Easy',
    subtopics: [
      { id: 1, title: 'Install the tools', done: true },
      { id: 2, title: 'Run ng new', done: true },
      { id: 3, title: 'Open it in the browser', done: true },
    ],
  },
  {
    id: 2, title: 'The app shell', status: 'done', minutes: 45, level: 'Easy',
    note: 'Compare it with your Day 02 notes.',
    subtopics: [
      { id: 1, title: 'Follow the startup chain', done: true },
      { id: 2, title: 'Build the sidebar layout', done: true },
    ],
  },
  {
    id: 3, title: 'Text from code', status: 'done', minutes: 30, level: 'Easy',
    subtopics: [
      { id: 1, title: 'Show a property with braces', done: true },
      { id: 2, title: 'Use a small expression', done: true },
    ],
  },
  {
    id: 4, title: 'Your first extra component', status: 'in-progress', minutes: 45, level: 'Medium',
    note: 'One component, one job.',
    subtopics: [
      { id: 1, title: 'Generate the Sidebar', done: true },
      { id: 2, title: 'Move its markup', done: true },
      { id: 3, title: 'Give it its own data', done: false },
    ],
  },
  { id: 5, title: 'Property binding', status: 'todo', minutes: 60, level: 'Medium', subtopics: [] },
];

const FAVORITES_KEY = 'learnbuddy.favorites';

function loadFavorites(): number[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (x): x is number => typeof x === 'number' && STARTER_TOPICS.some((t) => t.id === x),
    );
  } catch {
    return [];
  }
}

@Component({
  selector: 'app-root',
  imports: [Sidebar, FormsModule, TopicCard, DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  today = new Date(2026, 11, 8);
  lastStudied: Date | null = new Date(2026, 11, 7, 18, 30);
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
  favoriteIds = signal<number[]>(loadFavorites());
  lastAction = signal('Nothing yet');
  actionCount = signal(0);
  hideDone = signal(false);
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

  constructor() {
    effect(() => {
      console.log('Selected topic is now:', this.selectedTitle());
    });

    effect(() => {
      document.title = this.tabTitle();
    });

    effect((onCleanup) => {
      const title = this.selectedTitle();
      const timer = setTimeout(() => console.log('Settled on:', title), 1000);
      onCleanup(() => clearTimeout(timer));
    });

    effect(() => {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
      } catch {
        // storage can be blocked; the app still works without saving
      }
    });
  }

  message = computed(() => 'Selected: ' + this.selectedTrack());

  doneCount = computed(() => this.topics().filter((t) => t.status === 'done').length);
  inProgressCount = computed(() => this.topics().filter((t) => t.status === 'in-progress').length);
  subtopicsTotal = computed(() => this.topics().reduce((n, t) => n + t.subtopics.length, 0));
  subtopicsDone = computed(() =>
    this.topics().reduce((n, t) => n + t.subtopics.filter((s) => s.done).length, 0),
  );
  notStartedCount = computed(() => this.topics().length - this.doneCount() - this.inProgressCount());
  percentDone = computed(() => {
    const total = this.topics().length;
    return total === 0 ? 0 : Math.round((this.doneCount() / total) * 100);
  });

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

  tabTitle = computed(() => 'LearnBuddy · ' + this.percentDone() + '% done');

  visibleTopics = computed(() =>
    this.hideDone() ? this.topics().filter((t) => t.status !== 'done') : this.topics(),
  );

  selectedTopic = computed(() => this.topics().find((t) => t.id === this.selectedId()));

  selectedTitle = computed(() => {
    const topic = this.selectedTopic();
    if (!topic) {
      return 'None';
    }
    return this.hideDone() && topic.status === 'done' ? topic.title + ' (hidden)' : topic.title;
  });

  canStart = computed(() => this.selectedTopic()?.status === 'todo');
  canPause = computed(() => this.selectedTopic()?.status === 'in-progress');
  canComplete = computed(() => {
    const status = this.selectedTopic()?.status;
    return status !== undefined && status !== 'done';
  });
  canRemove = computed(() => this.selectedTopic() !== undefined);

  selectNext(): void {
    const ids = this.visibleTopics().map((t) => t.id);
    if (ids.length === 0) {
      return;
    }
    const current = this.selectedId();
    const at = current === null ? -1 : ids.indexOf(current);
    this.selectedId.set(ids[(at + 1) % ids.length]);
  }

  setStatus(id: number, status: TopicStatus): void {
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

  toggleSubtopic(event: SubtopicToggle): void {
    this.topics.update((list) =>
      list.map((t) =>
        t.id !== event.topicId
          ? t
          : {
              ...t,
              subtopics: t.subtopics.map((s) =>
                s.id === event.subtopicId ? { ...s, done: !s.done } : s,
              ),
            },
      ),
    );
    this.logAction('Subtopic changed', event.topicId);
  }

  toggleFavorite(id: number): void {
    this.favoriteIds.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  sortByTime(): void {
    this.topics.update((list) => [...list].sort((a, b) => a.minutes - b.minutes));
  }

  startSelected(): void {
    const id = this.selectedId();
    if (id !== null && this.canStart()) {
      this.startTopic(id);
    }
  }

  pauseSelected(): void {
    const id = this.selectedId();
    if (id !== null && this.canPause()) {
      this.setStatus(id, 'todo');
      this.logAction('Paused', id);
    }
  }

  completeSelected(): void {
    const id = this.selectedId();
    if (id !== null && this.canComplete()) {
      this.completeTopic(id);
    }
  }

  addTopic(): void {
    const nextId = Math.max(0, ...this.topics().map((t) => t.id)) + 1;
    const topic: Topic = {
      id: nextId,
      title: 'New topic ' + nextId,
      status: 'todo',
      minutes: 30,
      level: 'Easy',
      subtopics: [],
    };
    this.topics.update((list) => [...list, topic]);
    this.selectedId.set(nextId);
    this.logAction('Added', nextId);
  }

  removeSelected(): void {
    const id = this.selectedId();
    if (id === null || !this.canRemove()) {
      return;
    }
    this.logAction('Removed', id);
    const remaining = this.topics().filter((t) => t.id !== id);
    this.topics.set(remaining);
    this.favoriteIds.update((ids) => ids.filter((x) => x !== id));
    this.selectedId.set(remaining.length > 0 ? remaining[0].id : null);
  }

  toggleHideDone(): void {
    this.hideDone.update((hidden) => !hidden);
  }

  logAction(action: string, id: number): void {
    const topic = this.topics().find((t) => t.id === id);
    this.lastAction.set(action + ': ' + (topic ? topic.title : 'unknown topic ' + id));
    this.actionCount.update((n) => n + 1);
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

### `src/app/app.html`
```html
<div class="shell">
  <app-sidebar />

  <main class="main">
    <div class="hero">
      <header>
        <span class="pill"><time [attr.datetime]="today | date:'yyyy-MM-dd'">{{ today | date:'EEEE, d MMMM y' }}</time></span>
        <h1>{{ title }}</h1>
        <p>{{ tagline }}</p>
      </header>
      <p class="welcome">Welcome back, <strong>{{ learnerName }}</strong></p>
      <p class="track">Selected track: <span class="badge">{{ selectedTrack() }}</span></p>
      <p class="progress-line">{{ sessionsDone }} of {{ sessionsTotal }} sessions done</p>
      <p class="left">{{ sessionsTotal - sessionsDone }} sessions left</p>
      <p class="studied">Last studied: @if (lastStudied) {<time [attr.datetime]="lastStudied | date:'yyyy-MM-dd HH:mm'">{{ lastStudied | date:'EEE d MMM, h:mm a' }}</time>} @else {not yet}</p>
      <p class="caps">Name in capitals: {{ learnerName | uppercase }} ({{ learnerName.length }} letters)</p>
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
      <p class="search-line">{{ searchText === '' ? 'Type to search' : 'Searching for: ' + (searchText | lowercase) }}</p>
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
      <p class="message">{{ message() }}</p>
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
      <div class="tiles">
        <div class="tile">
          <span class="tile-num">{{ doneCount() }}</span>
          <span class="tile-label">Completed</span>
        </div>
        <div class="tile">
          <span class="tile-num">{{ inProgressCount() }}</span>
          <span class="tile-label">In progress</span>
        </div>
        <div class="tile">
          <span class="tile-num">{{ notStartedCount() }}</span>
          <span class="tile-label">Not started</span>
        </div>
        <div class="tile">
          <span class="tile-num">{{ percentDone() }}%</span>
          <span class="tile-label">Done</span>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"
               [attr.aria-valuenow]="percentDone()" aria-label="Topics done">
            <div class="bar-fill" [style.width.%]="percentDone()"></div>
          </div>
        </div>
      </div>
      <div class="tools">
        <button type="button" class="secondary" [disabled]="topics().length === 0" (click)="clearList()">Clear list</button>
        <button type="button" class="secondary" (click)="restoreList()">Restore list</button>
        <button type="button" class="secondary" (click)="reverseOrder()">Reverse order</button>
        <button type="button" class="secondary" [disabled]="topics().length === 0" (click)="selectNext()">Select next</button>
        <button type="button" class="secondary" (click)="sortByTime()">Sort by time</button>
      </div>
      <p class="count-line">{{ topics().length }} {{ topics().length === 1 ? 'topic' : 'topics' }} · {{ favoriteIds().length }} {{ favoriteIds().length === 1 ? 'favorite' : 'favorites' }} · {{ subtopicsTotal() === 0 ? 'no subtopics' : subtopicsDone() + ' of ' + subtopicsTotal() + ' subtopics done' }}@if (hideDone()) { · done topics hidden }</p>
      <p class="selected-line">Selected topic: {{ selectedTitle() | titlecase }}</p>
      <div class="action-bar" role="group" aria-label="Actions for the selected topic">
        <button type="button" class="secondary" [disabled]="!canStart()" (click)="startSelected()">Start lesson</button>
        <button type="button" class="secondary" [disabled]="!canPause()" (click)="pauseSelected()">Pause</button>
        <button type="button" class="secondary" [disabled]="!canComplete()" (click)="completeSelected()">Mark complete</button>
        <button type="button" class="secondary" [disabled]="!canRemove()" (click)="removeSelected()">Remove selected</button>
        <button type="button" class="secondary spaced" (click)="addTopic()">Add topic</button>
        <button type="button" class="secondary" [attr.aria-pressed]="hideDone()" (click)="toggleHideDone()">Hide done topics</button>
      </div>
      <ul class="topic-list">
        @for (topic of visibleTopics(); track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {
          <li class="topic-row" [class.even]="even" [class.selected]="topic.id === selectedId()"
              [attr.aria-current]="topic.id === selectedId() ? 'true' : null">
            <span class="num" [attr.title]="'Topic ' + (i + 1) + ' of ' + count">{{ i + 1 }}</span>
            <app-topic-card
              [topicId]="topic.id"
              [name]="topic.title"
              [status]="topic.status"
              [minutes]="topic.minutes"
              [level]="topic.level"
              [note]="topic.note"
              [subtopics]="topic.subtopics"
              [isFavorite]="favoriteIds().includes(topic.id)"
              (started)="startTopic($event)"
              (completed)="completeTopic($event)"
              (reviewed)="reviewTopic($event)"
              (favoriteToggled)="toggleFavorite($event)"
              (subtopicToggled)="toggleSubtopic($event)" />
            @if (first && last) {
              <span class="tag">Only topic</span>
            } @else if (first) {
              <span class="tag">First</span>
            } @else if (last) {
              <span class="tag">Last</span>
            }
          </li>
        } @empty {
          @if (topics().length === 0) {
            <li class="empty">You cleared the list. Press Restore list to bring the topics back.</li>
          } @else {
            <li class="empty">Every topic that is left is done and hidden. Press Hide done topics to show them again.</li>
          }
        }
      </ul>
      <p class="action-line">Last action: {{ lastAction() }} · Actions so far: {{ actionCount() }}</p>
      <p class="debug">Tab title now: <code>{{ tabTitle() }}</code></p>
    </section>
  </main>
</div>
```

### Unchanged today
`src/app/app.css`, `src/app/sidebar.*`, `src/app/subtopic.model.ts`, `src/app/topic-card.*`, `src/app/topic.model.ts`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] The pill, the studied line, capitals, search line and selected line are as in the picture.
- [ ] `notes/day23.md` has the format table, the display-only proof, the two messages and the date table.

## Recap
- A pipe formats for display; the stored value stays as it is.
- `date` letters are case-sensitive and months in `new Date(...)` start at 0.
- Inside `+` or `? :` put the pipe in brackets.
- Each component imports the pipes it uses.

## If something breaks
- **`No pipe found with name ...`.** Missing import or misspelled name.
- **Wrong month.** Zero-based month, or `m` instead of `M`.
- **Whole sentence lowercase.** Brackets around the pipe are missing.
- **`Last studied:` with nothing after it.** The value is `null`; add the `@else` text.
- **Console error about an invalid date.** The `date` pipe got text it cannot read.
