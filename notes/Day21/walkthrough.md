# Day 21: One Description of a Topic: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
A shared model file, typed data, signals and inputs, and an optional note (see `ui.svg`). New: `topic.model.ts`. Changed: `app.ts`, `app.html`, `topic-card.ts`.

## Build it, step by step

### Step 1: The model file
Create `src/app/topic.model.ts` by hand (it is not a component, so there is no generator): the two type aliases and the `Topic` interface with `readonly id` and optional `note`.
**You should see:** nothing yet; the file is not used.

### Step 2: Use it in `App`
Delete the `interface Topic` block from `app.ts`, add `import { Topic, TopicStatus } from './topic.model';`, and type the parameter of `setStatus` as `TopicStatus`.
**You should see:** the app builds and looks the same. If the terminal complains about a status text, a value in your data is outside the union: fix the value.

### Step 3: Type the card
In `topic-card.ts` import the model types, make `STATUS_LABELS` a `Record<TopicStatus | 'unknown', string>`, rename the transform to `toStatus` returning `TopicStatus | 'unknown'`, type `difficulty` as `TopicLevel`, and remove `statusKey` (use `this.status()` directly in `statusLabel` and `statusClass`).
**You should see:** the app builds; badges look the same.

### Step 4: The optional note
Add `note = input<string>();` to the card, extend `detail` to append the note when it exists, add `note` to two starter topics and `[note]="topic.note"` to the card tag in `app.html`.
**You should see:** open details on topics 2 and 4: the note follows the sentence; the other three show no `Note:`.

### Step 5: Sabotage
Write `'finished'` as a status; read the message; fix it. Delete one line of `STATUS_LABELS`; read the message; put it back.
**You should see:** two compile errors that point at the exact line.

## Exercise solutions

### 1. A typo that cannot hide
Message (wording may vary by version): type `'finished'` is not assignable to type `'todo' | 'in-progress' | 'done'`. It names the allowed values. On Day 10 the same typo built fine and produced a grey `Unknown` badge that someone would later report as a bug.

### 2. Optional and read-only
Assigning `topic.id = 7` gives an error that `id` is a read-only property. For the optional note the compiler makes you handle `undefined` where it is read: the card's `detail` computation does `const note = this.note(); return note ? ... : base;`. Without `?`, every topic would need a `note` (even an empty text) and the card would have to guess what an empty text means.

### 3. Data from outside
Force a bad value past the compiler, as outside data would be: `{ id: 6, title: 'X', status: 'blocked' as TopicStatus, ... }` (a cast that tells the compiler to believe you). The card's `toStatus` maps it to `'unknown'`, so the badge shows `Unknown`. Types are erased in the built app, so nothing checks what actually arrives. Places where outside data enters today: the text saved in `localStorage` (Day 20) and, as attributes written in templates; soon, server responses. Making `'blocked'` a real fourth status is also valid, but then it needs a label, a colour, and a decision in the tiles and action bar.

### 4. Where the compiler helps, where it does not
Adding `'paused'` to `TopicStatus`: the build complains at `STATUS_LABELS` (missing key). Possibly also where code assumes only three statuses. Not reported: there is no CSS class `status-paused`, so the badge would have the label but no colour; the tiles count it as "not started" by arithmetic without anyone deciding that; the action bar's availability rules do not mention it. Those need your memory, or tests.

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
              [note]="topic.note"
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
      <p class="debug">Tab title now: <code>{{ tabTitle() }}</code></p>
    </section>
  </main>
</div>
```

### `src/app/app.ts`
```ts
import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sidebar } from './sidebar';
import { TopicCard } from './topic-card';
import { Topic, TopicStatus } from './topic.model';

const STARTER_TOPICS: Topic[] = [
  { id: 1, title: 'Create the app', status: 'done', minutes: 30, level: 'Easy' },
  { id: 2, title: 'The app shell', status: 'done', minutes: 45, level: 'Easy', note: 'Compare it with your Day 02 notes.' },
  { id: 3, title: 'Text from code', status: 'done', minutes: 30, level: 'Easy' },
  { id: 4, title: 'Your first extra component', status: 'in-progress', minutes: 45, level: 'Medium', note: 'One component, one job.' },
  { id: 5, title: 'Property binding', status: 'todo', minutes: 60, level: 'Medium' },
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

### `src/app/topic-card.ts`
```ts
import { Component, computed, input, numberAttribute, output, signal } from '@angular/core';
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
  isFavorite = input(false);

  started = output<number>();
  completed = output<number>();
  reviewed = output<number>();
  favoriteToggled = output<number>();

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

  statusLabel = computed(() => STATUS_LABELS[this.status()]);
  statusClass = computed(() => 'status-' + this.status());

  toggleDetails(): void {
    this.expanded.update((open) => !open);
  }
}
```

### `src/app/topic.model.ts`
```ts
export type TopicStatus = 'todo' | 'in-progress' | 'done';

export type TopicLevel = 'Easy' | 'Medium' | 'Hard';

export interface Topic {
  readonly id: number;
  title: string;
  status: TopicStatus;
  minutes: number;
  level: TopicLevel;
  note?: string;
}
```

### Unchanged today
`src/app/app.css`, `src/app/topic-card.css`, `src/app/topic-card.html`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] A bad status in code does not build.
- [ ] `notes/day21.md` has the four answers.

## Recap
- One model file, imported everywhere.
- Unions close lists; `readonly` and `?` describe fields; `Record` stays complete.
- Types are erased: check outside data at the boundary.

## If something breaks
- **`string` not assignable to `TopicStatus`.** Type the variable with the model.
- **Cannot find name `Topic`.** Missing `export` or `import`.
- **`Note: undefined` on screen.** Check the optional value before printing.
- **Build error at `STATUS_LABELS`.** A key is missing or misspelled.
