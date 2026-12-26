# Day 19: Buttons That Change State: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
An action bar for the selected topic, add and remove, a filter toggle and a counter (see `ui.svg`). `app.ts`, `app.html`, `app.css` change.

## Build it, step by step

### Step 1: Derive the selected topic
Add `selectedTopic` and rebuild `selectedTitle` from it. Add `canStart`, `canPause`, `canComplete`, `canRemove`.
**You should see:** no change on screen.

### Step 2: The action bar
Add the `div.action-bar` with the first three buttons bound to `[disabled]="!canStart()"` and so on, and their methods `startSelected`, `pauseSelected`, `completeSelected`.
**You should see:** with topic 1 selected (done) all three buttons are disabled. Press `Select next` until topic 4 (in progress) is selected: `Pause` and `Mark complete` become enabled, `Start lesson` stays disabled.

### Step 3: Counter and log signal
Turn `lastAction` into a signal, add `actionCount`, update `logAction`, and change the template line.
**You should see:** `Last action: Nothing yet · Actions so far: 0`, then it counts.

### Step 4: Add and remove
Add `addTopic`, `removeSelected` and the two buttons.
**You should see:** a new `New topic 6` row, selected; removing it brings the list back.

### Step 5: The filter
Add `hideDone`, `toggleHideDone`, `visibleTopics`; loop over `visibleTopics()`; add the pressed-state style; update the count line and `selectNext`.
**You should see:** with the toggle pressed, done topics vanish, chips renumber, tiles stay the same.

### Step 6: The empty states
Wrap the `@empty` content in `@if (topics().length === 0) ... @else ...`.
**You should see:** Clear gives the old message; completing everything and hiding done gives the new one.

## Exercise solutions

### 1. The availability table
| Selected status | Start lesson | Pause | Mark complete | Remove selected |
|---|---|---|---|---|
| `todo` | enabled | disabled | enabled | enabled |
| `in-progress` | disabled | enabled | enabled | enabled |
| `done` | disabled | disabled | disabled | enabled |
| `blocked` (unknown) | disabled | disabled | enabled | enabled |
| nothing selected | disabled | disabled | disabled | disabled |
With stored flags, every method that changes a topic or the selection (including `Reverse`, `Sort`, `Clear`, `Restore`, `Add`, `Remove`) would have to update four booleans, and one forgotten update leaves a button wrong. With `computed` nothing needs to be remembered.

### 2. The id that came back
Star topic 5 (highest id), remove it without cleaning favorites, add a topic: it is `New topic 5` with the same id 5 and **already starred**. Clean fix: `removeSelected` also filters the id out of `favoriteIds`. Other fix: a counter signal that only grows (`nextId`), so an id is never reused. Cost: one more fact to keep right (and to restore on `Restore list`). Chosen: clean up on removal, because the state stays smaller; the price is that every other place that stores ids must also be cleaned (remember that when you add one).

### 3. Hide done topics
With the toggle pressed: done topics disappear from the list, the chips renumber from 1, `First`/`Last` follow the visible rows, tiles still count everything, the count line shows `done topics hidden`. If the selected topic is done and hidden, the line reads `Selected topic: <title> (hidden)`. Pressing `Mark complete` on the selected topic while the filter is on: the row vanishes, the tiles rise, the selection line says `(hidden)`. That last behaviour is a decision: the alternative is to clear the selection when it becomes hidden. Two empty messages: cleared (`topics().length === 0`) versus everything hidden.

### 4. Facts and answers
| Member | Kind |
|---|---|
| `topics`, `favoriteIds`, `selectedId`, `selectedTrack`, `hideDone`, `lastAction`, `actionCount` | fact |
| `selectedTopic`, `selectedTitle`, `visibleTopics`, `canStart`, `canPause`, `canComplete`, `canRemove`, `doneCount`, `inProgressCount`, `notStartedCount`, `percentDone`, `message` | derived |
`actionCount` is a fact: nothing else records how many actions happened. Keeping a list of all actions would let you derive the count, but then the list is the fact and it grows forever for one number. The wrongly stored values would be the four `can...` booleans.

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

.tiles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 16px;
}

.tile {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #ffffff;
  border: 1px solid #d9e3e5;
  border-radius: 12px;
  padding: 16px 20px;
  color: #10243a;
}

.tile-num {
  font-size: 32px;
  font-weight: bold;
  font-variant-numeric: tabular-nums;
}

.tile-label {
  font-size: 14px;
  color: #5b6b73;
}

.tile .bar {
  margin-top: 8px;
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

.secondary[aria-pressed='true'] {
  background: #15965f;
  color: #ffffff;
}

.action-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

.action-bar .spaced {
  margin-left: auto;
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

.selected-line {
  margin: 4px 0 0;
  color: #10243a;
  font-size: 14px;
  font-weight: bold;
}

.topic-row.selected {
  border-color: #15965f;
  box-shadow: 0 0 0 2px #15965f;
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
      <p class="count-line">{{ topics().length }} {{ topics().length === 1 ? 'topic' : 'topics' }} · {{ favoriteIds().length }} {{ favoriteIds().length === 1 ? 'favorite' : 'favorites' }}@if (hideDone()) { · done topics hidden }</p>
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
          @if (topics().length === 0) {
            <li class="empty">You cleared the list. Press Restore list to bring the topics back.</li>
          } @else {
            <li class="empty">Every topic that is left is done and hidden. Press Hide done topics to show them again.</li>
          }
        }
      </ul>
      <p class="action-line">Last action: {{ lastAction() }} · Actions so far: {{ actionCount() }}</p>
    </section>
  </main>
</div>
```

### `src/app/app.ts`
```ts
import { Component, computed, signal } from '@angular/core';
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

  message = computed(() => 'Selected: ' + this.selectedTrack());

  doneCount = computed(() => this.topics().filter((t) => t.status === 'done').length);
  inProgressCount = computed(() => this.topics().filter((t) => t.status === 'in-progress').length);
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

### Unchanged today
`src/app/topic-card.css`, `src/app/topic-card.html`, `src/app/topic-card.ts`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] The table from exercise 1 holds in the browser.
- [ ] `notes/day19.md` has the four answers.

## Recap
- Event, tiny update, everything else derived.
- Availability and filters are computed.
- Add, remove, toggle, counter patterns; clean up ids.

## If something breaks
- **Button enabled when it should not be.** Check the computed and the `!` in `[disabled]`.
- **Object is possibly undefined.** Use `?.`.
- **Starred new topic.** Favorites not cleaned on removal.
- **Hidden row still counted in chips.** The loop still reads `topics()`.
