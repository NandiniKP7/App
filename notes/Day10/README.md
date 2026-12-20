# Day 10: Lists and Decisions in the Template (control flow)

![What we build today](ui.svg)

A screen that always shows the same things is a poster. Real screens **decide**: show this or not, repeat that for every item, show a different badge per status. Angular does it with three blocks you write directly in the template: `@if`, `@for` and `@switch`. Today you build a **Topics** list that uses all three.

## What you will learn
**Angular:** `@if`, `@for (... track ...)`, `@empty`, `@switch`/`@case`/`@default`; arrays of objects; an `interface`; `.length` in a template.
**HTML:** `ul`/`li` as rows, `input type="checkbox"` with an accessible name.
**CSS:** list rows as cards, status badges, a row layout with `margin-left: auto`.

---

## Part 1: The data

### 1. An interface describes one item
```ts
interface Topic {
  id: number;
  title: string;
  status: string;
}
```
An `interface` is a **shape**: "a Topic always has an `id` (number), a `title` and a `status` (text)". It exists only for TypeScript (the compiler); it disappears when the app is built. Put it at the top of `app.ts`, above `@Component`.

> QE comparison: it is the type of one row in your test data table.

### 2. An array of them
```ts
const STARTER_TOPICS: Topic[] = [
  { id: 1, title: 'Create the app', status: 'done' },
  { id: 2, title: 'The app shell', status: 'done' },
  { id: 3, title: 'Text from code', status: 'done' },
  { id: 4, title: 'Your first extra component', status: 'in-progress' },
  { id: 5, title: 'Property binding', status: 'todo' },
];
```
`Topic[]` means "a list of Topic". In the class:
```ts
topics: Topic[] = [...STARTER_TOPICS];
```
`[...x]` makes a **copy** of the array, so changing `topics` never touches `STARTER_TOPICS` (used by Restore).

---

## Part 2: Control flow blocks (Angular)

### 3. `@for`: repeat for every item
```html
<ul>
  @for (topic of topics; track topic.id) {
    <li>{{ topic.title }}</li>
  }
</ul>
```
Read: "for each `topic` of `topics`, write one `li`". Inside the block, `topic` is the current item. Compare with Day 06, where you wrote two cards by hand: this is how you stop copying.

### 4. `track`: the identity of a row
`track` is **required**. It tells Angular how to recognise each row from one update to the next:
- `track topic.id`: row identity = the topic. If the list is reordered, Angular **moves** the existing rows with their topics.
- `track $index`: row identity = position. If the list is reordered, Angular **reuses the row at each position** and just changes its text.

The difference is invisible until a row holds something Angular does not control: a ticked checkbox, text typed into a box, focus. With `track $index` the tick stays at *position 1* while the topic moved: now the wrong topic looks ticked. Exercise 1 makes you see it. Rule: **track a stable, unique id.**

### 5. `@empty`: nothing to show
```html
@for (topic of topics; track topic.id) {
  <li>{{ topic.title }}</li>
} @empty {
  <li class="empty">No topics yet. Press Restore list.</li>
}
```
`@empty` renders when the list has **zero** items. Never leave an empty list as a blank space.

### 6. `@if`: show or hide
```html
@if (topic.status !== 'done') {
  <button type="button" class="start">Start</button>
}
```
When the condition is false the element **does not exist** in the page (unlike hiding with CSS). There is also `@else`:
```html
@if (topics.length === 0) { ... } @else { ... }
```
`topics.length` is the number of items.

### 7. `@switch`: one of several
```html
@switch (topic.status) {
  @case ('done')        { <span class="status status-done">Done</span> }
  @case ('in-progress') { <span class="status status-progress">In progress</span> }
  @case ('todo')        { <span class="status status-todo">To do</span> }
  @default              { <span class="status status-unknown">Unknown</span> }
}
```
It compares the value with each `@case`. **`@default` is what saves you** from data you did not expect (a typo, a new status from a server): without it, the row silently shows no badge.

### 8. Methods for the buttons
```ts
clearList(): void { this.topics = []; }
restoreList(): void { this.topics = [...STARTER_TOPICS]; }
reverseOrder(): void { this.topics = [...this.topics].reverse(); }
```
`reverse()` changes the array it is called on, so copy first (`[...]`): never mutate data you do not own.

---

## Part 3: HTML and CSS

### 9. A checkbox must have a name
A checkbox with no text next to it is announced as just "checkbox". Give it one:
```html
<input type="checkbox" class="pick" [attr.aria-label]="'Select ' + topic.title">
```
(`[attr.aria-label]` from Day 07; the expression builds the text with `+`.)

### 10. A row: title, badge, button
```css
.topic-row   { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: #fff; border: 1px solid #d9e3e5; border-radius: 10px; }
.topic-title { flex: 1; }
.status      { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: bold; }
.status-done     { background: #e3f5ed; color: #0f7a4d; }
.status-progress { background: #fff3d6; color: #8a5a00; }
.status-todo     { background: #eef1f2; color: #5b6b73; }
.status-unknown  { background: #f4f7f6; color: #5b6b73; border: 1px dashed #5b6b73; }
```
`flex: 1` on the title pushes badge and button to the right. A list of rows needs `list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px;`.

Never signal a state by colour alone: every badge also has **text**.

---

## Common problems
- **Terminal: `@for` requires `track`.** Add `track topic.id`.
- **Nothing shows.** `topics` is empty, or `@for (topic of topics ...)` has a typo in the array name.
- **A row without a badge.** No `@default` and an unexpected status.
- **After Restore the list shows twice the items / old edits.** You did not copy with `[...]`.
- **The Start button is still there for done topics.** Condition is inverted (`===` vs `!==`).

## Recap
- `@for ... track id` repeats, `@empty` handles zero, `@if` shows or removes, `@switch` picks one of several with a `@default`.
- `interface` names the shape of an item.
- Always track a stable id; always have a default and an empty state.

## Next
Open `requirements.md`.
