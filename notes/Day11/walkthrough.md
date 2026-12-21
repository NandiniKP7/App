# Day 11: Where Am I in the Loop?: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
Numbered, striped, labelled topic rows (see `ui.svg`). `app.html` and `app.css` change; `app.ts` does not.

## Build it, step by step

### Step 1: Name the loop values
Change the `@for` line to `@for (topic of topics; track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {`.
**You should see:** no change.

### Step 2: The chip
Add `<span class="num" [attr.title]="'Topic ' + (i + 1) + ' of ' + count">{{ i + 1 }}</span>` as the first child of the row.
**You should see:** an unstyled digit 1 to 5 before each checkbox; hover shows `Topic 3 of 5`.

### Step 3: The zebra class
Add `[class.even]="even"` to the `li`. Predict first: which rows? **You should see:** nothing yet (no rule exists).

### Step 4: Labels
Add the `@if (first && last) ... @else if (first) ... @else if (last)` chain after the Start `@if`.
**You should see:** the words `First` and `Last` at the ends of the first and last row.

### Step 5: The count line
Add `<p class="count-line">{{ topics.length }} {{ topics.length === 1 ? 'topic' : 'topics' }}</p>` between `.tools` and the `ul`.
**You should see:** `5 topics` above the list.

### Step 6: CSS
Add `.topic-row.even`, `.num`, `.tag`, `.count-line` (finished file below).
**You should see:** dark round chips, rows 1, 3, 5 tinted, outlined labels.

## Exercise solutions

### 1. Position or identity?
After Reverse the topic "Property binding" is on top and its chip says **1**. The chip is `i + 1`, the place in the list, so numbers always read 1 to 5 downwards. Had it shown `topic.id`, the column would read 5, 4, 3, 2, 1: the chip would follow the topic. Note: "The chips answer: how far down the list am I. The topic id answers: which topic is this. This screen means position." Keep `i + 1`.

### 2. One topic only
With a one-item list the row is both first and last. A chain `@if (first && last) ... @else if (first) ... @else if (last)` picks exactly one branch. Two separate `@if` blocks would print `First` **and** `Last`. After the experiment, put the five topics back.

### 3. The total, inside and outside
`{{ $count }}` above the list fails: the terminal says the property does not exist on type `App`, because the value only exists inside `@for`. Use `topics.length`. The question-mark expression `topics.length === 1 ? 'topic' : 'topics'` gives `1 topic`; zero gives `0 topics`. The tooltip can use `count` because it is **inside** the row.

### 4. What does "first" mean?
After Reverse the first row is "Property binding" or, depending on your data order, a finished topic. `Start here` would be false whenever the first row is done. The loop values know **position only**. To label the right row you need the status of every topic (find the first one that is not done): a calculation over the whole list, which comes with `computed` on Day 17. Keep `First`.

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

.topic-title {
  flex: 1;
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
            <input type="checkbox" class="pick" [attr.aria-label]="'Select ' + topic.title">
            <span class="topic-title">{{ topic.title }}</span>
            @switch (topic.status) {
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
            @if (topic.status !== 'done') {
              <button type="button" class="start">Start</button>
            }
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

### Unchanged today
`src/app/app.ts`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Reverse: chips read 1 to 5; ticks travel with topics.
- [ ] `notes/day11.md` has the four answers.

## Recap
- `$index` (from 0), `$count`, `$first`, `$last`, `$even`, `$odd`, named with `let`.
- Only inside the block; outside use the array.
- Position is not identity.

## If something breaks
- **Terminal: `Property 'i' does not exist`.** The name was used before `let i = $index`, or outside the block.
- **Chips start at 0.** Use `i + 1`.
- **No tint.** The `.topic-row.even` rule is missing or the class binding is misspelled.
- **Chip is squeezed.** Add `flex-shrink: 0`.
- **`First` and `Last` both on one row.** Use one chain, not two `@if` blocks.
