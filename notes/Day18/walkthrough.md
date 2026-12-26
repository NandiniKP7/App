# Day 18: Inputs Are Signals: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
`TopicCard` calculates its own text and keeps its own panel state (see `ui.svg`). `topic-card.ts`, `topic-card.html`, `topic-card.css` change; `App` does not.

## Build it, step by step

### Step 1: `meta`
Import `computed`, add `meta`, and replace the long expression in the template by `{{ meta() }}`.
**You should see:** exactly the same second line.

### Step 2: The status lookup
Add `STATUS_LABELS` above the class, then `statusKey`, `statusLabel`, `statusClass`. Replace the whole `@switch` by one `span` with `[class]="statusClass()"`.
**You should see:** the same badges. They lose their colour for `In progress` until step 5.

### Step 3: The local state
Import `signal`, add `expanded` and `toggleDetails`, plus `detail`.
**You should see:** no change.

### Step 4: The toggle and the panel
Add the `Details` button (with `aria-expanded` and `aria-label`) before the star, and the `@if (expanded())` paragraph at the end of the template.
**You should see:** `Details` after each row; pressing it shows the sentence below the row, in the wrong place until step 5.

### Step 5: CSS
In `topic-card.css`: rename `.status-progress` to `.status-in-progress`, add `flex-wrap: wrap` to `:host`, and add `.details-toggle` and `.details`.
**You should see:** coloured badges, the sentence on its own line under the title, a link-looking toggle.

### Step 6: Try the lifetimes
Open two cards, press Reverse, then Clear and Restore.
**You should see:** the same two open after Reverse; all closed after Restore.

## Exercise solutions

### 1. What recomputes?
Log inside `meta`. With the page loaded: one line per card (five). Press `Complete` on one topic: **no new lines**; the topic's minutes and difficulty did not change, so `meta` is still correct. `Sort by time` and `Reverse order`: no new lines either, because the cards are moved, not rebuilt (tracked by id). `Clear` then `Restore` builds five new cards: five lines. Only a change to what `meta` read, or a new card, runs it.

### 2. Whose state is it?
| Action | Open panel (tracked by id) | Open panel (tracked by position) |
|---|---|---|
| Reverse / Sort | follows its topic | stays at the same row; shows another topic's text |
| Clear then Restore | closed (new cards) | closed |
Predict, observe, then keep `track topic.id`.

### 3. The stale copy
A field such as `badgeText = this.status() === 'done' ? 'Done' : 'Not done'` shows `Not done` even on done topics, because the card object is created before the inputs are filled, so it saw the default `'todo'`. It also never changes when the status later changes. (A required input read there gives an error that no value is available yet.) A computed runs when read, after the inputs exist, and again after a change.

### 4. Logic in the template or in the class?
Gain: the badge is a table plus three tiny formulas; a new status is **one entry**; the logic can be checked without drawing anything. Cost: a reader must hop between template and class, and a missing entry silently becomes `Unknown`. With `@switch` a new status is one more branch in the template. Five cases (`done`, `in-progress`, `todo`, `blocked`, empty text) all land on a defined key: the first three on themselves, the last two on `unknown`. To check without clicking, later days give you a unit test on the class.

## The finished files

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
}
```

### `src/app/topic-card.ts`
```ts
import { Component, computed, input, numberAttribute, output, signal } from '@angular/core';

const STATUS_LABELS: Record<string, string> = {
  done: 'Done',
  'in-progress': 'In progress',
  todo: 'To do',
  unknown: 'Unknown',
};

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

  expanded = signal(false);

  meta = computed(() => {
    const label = this.minutes() > 0 ? this.minutes() + ' min' : 'No estimate';
    return label + ' · ' + this.difficulty();
  });

  detail = computed(() => {
    const m = this.minutes();
    return m > 0
      ? 'About ' + m + ' minutes at ' + this.difficulty() + ' level.'
      : 'No time estimate yet.';
  });

  statusKey = computed(() => (Object.hasOwn(STATUS_LABELS, this.status()) ? this.status() : 'unknown'));
  statusLabel = computed(() => STATUS_LABELS[this.statusKey()]);
  statusClass = computed(() => 'status-' + this.statusKey());

  toggleDetails(): void {
    this.expanded.update((open) => !open);
  }
}
```

### Unchanged today
`src/app/app.css`, `src/app/app.html`, `src/app/app.ts`, `src/app/sidebar.*`, `src/styles.css`, `public/icons/`.

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] Two open panels survive Reverse; Clear then Restore closes them.
- [ ] `notes/day18.md` has the four answers.

## Recap
- Inputs, `signal()` and `computed()` are three kinds of signal; ask who owns the fact.
- Never copy an input into a field.
- Local state lives with the object; `track` decides which object.

## If something breaks
- **Badge always To do.** A field copy of an input.
- **Panel text beside the title.** `flex-wrap`/`flex-basis` missing.
- **`In progress` has no colour.** Class name mismatch (`status-in-progress`).
- **Open state jumps between topics.** The list is not tracked by id.
