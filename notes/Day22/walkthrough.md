# Day 22: A Topic With Parts: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Subtopics inside topics, a checklist in the open card, a typed event and a nested update (see `ui.svg`). New: `subtopic.model.ts`. Changed: `topic.model.ts`, `app.ts`, `app.html`, `topic-card.ts`, `topic-card.html`, `topic-card.css`.

## Build it, step by step

### Step 1: The subtopic model
Create `src/app/subtopic.model.ts` by hand: `Subtopic` (`readonly id`, `title`, `done`) and `SubtopicToggle` (`topicId`, `subtopicId`, both `readonly`).
**You should see:** nothing yet.

### Step 2: Add the list to `Topic`
In `topic.model.ts` import `Subtopic` and add `subtopics: Subtopic[];` to `Topic`.
**You should see:** the terminal fills with errors: every starter topic and the code in `addTopic()` lacks `subtopics`. The compiler is listing the work for you.

### Step 3: Fix the data
Give topics 1 to 4 two or three subtopics each (topic 4 has one with `done: false`), give topic 5 `subtopics: []`, and add `subtopics: []` to the topic made in `addTopic()`.
**You should see:** the errors disappear and the screen is unchanged.

### Step 4: Pass the list to the card
Add `input<Subtopic[]>([])` named `subtopics`, and in `app.html` add `[subtopics]="topic.subtopics"` to the card tag.
**You should see:** no visible change yet.

### Step 5: Show the checklist
In the card add the computed `subtopicLine`, the `@if (expanded())` block with the `div.subtopics`, the three `.sub-*` rules and `.subtopics`.
**You should see:** open topic 4: `2 of 3 subtopics done` and three checkboxes (two ticked and crossed out). Open topic 5: `No subtopics yet.`

### Step 6: Report the tick
Add `subtopicToggled = output<SubtopicToggle>()` and the method `toggleSubtopic(subtopicId)` in the card; wire `(change)` on the checkbox.
**You should see:** nothing changes when you tick (the card only reports; no parent listens).

### Step 7: Make the change in `App`
Add `(subtopicToggled)="toggleSubtopic($event)"` to the card tag and the method `toggleSubtopic(event: SubtopicToggle)` in `app.ts` (copy every level, then `logAction`).
**You should see:** tick `Give it its own data`: the line becomes `3 of 3 subtopics done`, the log line reads `Last action: Subtopic changed: Your first extra component`.

### Step 8: Totals
Add the two computed totals and append `· N of M subtopics done` to the topics line.
**You should see:** `9 of 10 subtopics done` at the start, `10 of 10` after the tick above. With `Clear list` the line says `no subtopics` (see exercise 2).

## Exercise solutions

### 1. The in-place shortcut
Shortcut version of `toggleSubtopic`: find the topic, find the subtopic, `sub.done = !sub.done`. No signal is written.
| Place | Prediction | Reasoning |
|---|---|---|
| The checkbox itself | flips | the browser flips a checkbox on click, whatever your code does |
| `2 of 3 subtopics done` in the card | stays | the card's input still holds the same list object, so the `computed` has no reason to run again |
| The topics line | stays | `topics` announced nothing |
| `Last action` | stays | `logAction` was never called in this version |
| After `Restore list` | **not** the starting data | the starting objects were the ones changed: the screen restores what it was handed, which is now changed |
These are reasoned expectations. Check each in your browser and write down any difference with the reason. If you also add `this.topics.update((list) => [...list])` after the in-place change, the topics line will refresh (a new outer list) but the card's line stays stale, because each topic's `subtopics` is still the same list. A screen that is half right is harder to debug than one that is fully wrong.
The fix is the four-level copy shown in the finished `app.ts`.

### 2. Totals that cannot go wrong
The totals are `computed`, so they follow the topics. `Add topic`: total unchanged (the new list is empty). `Remove selected` on topic 4: total and done both drop (to 7 and 7 here: topic 4 had 3 subtopics, 2 of them done). `Clear list`: the total is 0, and the finished template then prints `no subtopics` instead of `0 of 0 subtopics done`. `0 of 0` is true but reads like a bug; a sentence says what is going on. Whatever you choose, nothing may show `NaN` or a stray symbol. The percentage version of the problem (`0 / 0`) is the reason Day 17 guarded the tile.

### 3. Empty, missing or unknown?
| Option | Card needs | A reader of the data learns |
|---|---|---|
| `subtopics: []` | nothing extra: `.length` is always safe | "this topic has no parts" |
| `subtopics?: Subtopic[]` | a check for `undefined` before `.length`, `.filter`, `@for` | "unknown or none" (two meanings in one value) |
| a flag `hasParts` next to the list | trust that the flag and the list agree | two facts that can disagree (the tile that lies of Day 8) |
The first is the simplest and the safest, so the app keeps it. The optional `note` from Day 21 is different: a note really can be absent and an empty note has no meaning.

### 4. Promise or check?
| Place | Kind | Why |
|---|---|---|
| `(event.target as HTMLInputElement).value` in `onSearch` | promise | the compiler is told it is an input; nothing checks. Safe in practice because the handler is attached to one `input` |
| `const parsed: unknown = JSON.parse(raw)` | check follows | the value is unusable until `Array.isArray` and the number filter have run |
| `(x): x is number => typeof x === 'number' ...` | check | an explicit test of every item |
| `status: 'blocked' as TopicStatus` (exercise from Day 21) | promise, on purpose | it exists only to simulate bad data |
The cast in `onSearch` is the low risk one; the favorites loader reads text that could contain anything, so it must check.

## The finished files

### `src/app/subtopic.model.ts`
```ts
export interface Subtopic {
  readonly id: number;
  title: string;
  done: boolean;
}

export interface SubtopicToggle {
  readonly topicId: number;
  readonly subtopicId: number;
}
```

### `src/app/topic.model.ts`
```ts
import { Subtopic } from './subtopic.model';

export type TopicStatus = 'todo' | 'in-progress' | 'done';

export type TopicLevel = 'Easy' | 'Medium' | 'Hard';

export interface Topic {
  readonly id: number;
  title: string;
  status: TopicStatus;
  minutes: number;
  level: TopicLevel;
  note?: string;
  subtopics: Subtopic[];
}
```

### `src/app/topic-card.ts`
```ts
import { Component, computed, input, numberAttribute, output, signal } from '@angular/core';
import { Subtopic, SubtopicToggle } from './subtopic.model';
import { TopicLevel, TopicStatus } from './topic.model';

const STATUS_LABELS: Record<TopicStatus | 'unknown', string> = {
  done: 'Done',
  'in-progress': 'In progress',
  todo: 'To do',
  unknown: 'Unknown',
};

function toStatus(value: string): TopicStatus | 'unknown' {
  const clean = value.trim().toLowerCase();
  return clean === 'todo' || clean === 'in-progress' || clean === 'done' ? clean : 'unknown';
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
  status = input<TopicStatus | 'unknown', string>('todo', { transform: toStatus });
  minutes = input(0, { transform: numberAttribute });
  difficulty = input<TopicLevel>('Easy', { alias: 'level' });
  note = input<string>();
  subtopics = input<Subtopic[]>([]);
  isFavorite = input(false);

  started = output<number>();
  completed = output<number>();
  reviewed = output<number>();
  favoriteToggled = output<number>();
  subtopicToggled = output<SubtopicToggle>();

  expanded = signal(false);

  meta = computed(() => {
    const label = this.minutes() > 0 ? this.minutes() + ' min' : 'No estimate';
    return label + ' · ' + this.difficulty();
  });

  detail = computed(() => {
    const m = this.minutes();
    const base = m > 0
      ? 'About ' + m + ' minutes at ' + this.difficulty() + ' level.'
      : 'No time estimate yet.';
    const note = this.note();
    return note ? base + ' Note: ' + note : base;
  });

  subtopicLine = computed(() => {
    const list = this.subtopics();
    if (list.length === 0) {
      return 'No subtopics yet.';
    }
    const done = list.filter((s) => s.done).length;
    return done + ' of ' + list.length + ' subtopics done';
  });

  statusLabel = computed(() => STATUS_LABELS[this.status()]);
  statusClass = computed(() => 'status-' + this.status());

  toggleDetails(): void {
    this.expanded.update((open) => !open);
  }

  toggleSubtopic(subtopicId: number): void {
    this.subtopicToggled.emit({ topicId: this.topicId(), subtopicId });
  }
}
```

### `src/app/topic-card.html`
```html
<input type="checkbox" class="pick" [attr.aria-label]="'Select ' + name()">
<span class="topic-main">
  <span class="topic-title">{{ name() }}</span>
  <span class="meta">{{ meta() }}</span>
</span>
<span class="status" [class]="statusClass()">{{ statusLabel() }}</span>
@if (status() !== 'done') {
  <button type="button" class="start" [attr.aria-label]="'Start ' + name()"
          (click)="started.emit(topicId())">Start</button>
  <button type="button" class="complete" [attr.aria-label]="'Complete ' + name()"
          (click)="completed.emit(topicId())">Complete</button>
} @else {
  <button type="button" class="review" [attr.aria-label]="'Review ' + name()"
          (click)="reviewed.emit(topicId())">Review</button>
}
<button type="button" class="details-toggle" [attr.aria-expanded]="expanded()"
        [attr.aria-label]="(expanded() ? 'Hide details of ' : 'Show details of ') + name()"
        (click)="toggleDetails()">{{ expanded() ? 'Hide' : 'Details' }}</button>
<button type="button" class="fav" [attr.aria-pressed]="isFavorite()" [attr.aria-label]="'Favorite ' + name()"
        (click)="favoriteToggled.emit(topicId())">{{ isFavorite() ? '★' : '☆' }}</button>
@if (expanded()) {
  <p class="details">{{ detail() }}</p>
  <div class="subtopics">
    <p class="sub-line">{{ subtopicLine() }}</p>
    @if (subtopics().length > 0) {
      <ul class="sub-list">
        @for (sub of subtopics(); track sub.id) {
          <li>
            <label class="sub-item">
              <input type="checkbox" [checked]="sub.done" (change)="toggleSubtopic(sub.id)">
              <span [class.done]="sub.done">{{ sub.title }}</span>
            </label>
          </li>
        }
      </ul>
    }
  </div>
}
```

### `src/app/topic-card.css`
```css
:host {
  display: flex;
  flex-wrap: wrap;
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

.status-in-progress {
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

.details-toggle {
  background: none;
  border: none;
  padding: 4px 6px;
  color: #0e3441;
  font-size: 13px;
  text-decoration: underline;
  cursor: pointer;
}

.details-toggle:focus-visible {
  outline: 3px solid #0e3441;
  outline-offset: 2px;
}

.details {
  flex-basis: 100%;
  margin: 0;
  padding-left: 28px;
  font-size: 13px;
  color: #5b6b73;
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

.subtopics {
  flex-basis: 100%;
  padding-left: 28px;
}

.sub-line {
  margin: 0 0 6px;
  font-size: 13px;
  font-weight: bold;
  color: #10243a;
}

.sub-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sub-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #10243a;
  cursor: pointer;
}

.sub-item .done {
  color: #5b6b73;
  text-decoration: line-through;
}
```

### `src/app/app.ts`
```ts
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
      <p class="selected-line">Selected topic: {{ selectedTitle() }}</p>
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
`src/app/app.css`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Ticking one subtopic changes the card's line, the topics line and the log together.
- [ ] `Restore list` restores the ticks.
- [ ] `notes/day22.md` has the four answers.

## Recap
- A topic holds a list of subtopics, each with its own model file; imports point from big to small.
- The card reports `{ topicId, subtopicId }`; `App` copies every level on the path and updates the signal.
- Totals are `computed`; `unknown` is checked, `as` is a promise.

## If something breaks
- **`subtopics` is missing in type ...** A topic in the data or in `addTopic()` has no list.
- **The line `2 of 3` does not move.** The data was changed in place, or `(subtopicToggled)` is not on the card tag.
- **Another topic's box changes.** Compare both ids in the `map` calls.
- **Empty `ul` shows for topic 5.** The `@if (subtopics().length > 0)` is missing.
- **Restore list keeps your ticks.** Something changed the starting objects in place.
