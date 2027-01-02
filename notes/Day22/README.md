# Day 22: A Topic With Parts (nested models)

![What we build today](ui.svg)

Yesterday one file described one topic with flat fields: a number, some text, a closed list of statuses. Real data is rarely flat. A topic has **parts**: "Generate the Sidebar", "Move its markup", "Give it its own data". Today a topic **contains** a list of smaller things, each described by its own model, and you learn the one habit that keeps nested data safe: **copy every level on the path to the change**.

## What you will learn
**Angular / TypeScript:** a model inside a model (`Subtopic[]` inside `Topic`), separate model files and which file may import which, a typed event payload, an input that receives an array of objects, a required list that may be empty, changing one deep item without changing anything else, totals across nested data, why `any` is avoided and `unknown` is preferred.
**HTML:** a checkbox with a visible label, `checked` as a property, a list inside a panel.
**CSS:** `text-decoration: line-through`, reusing `flex-basis: 100%`, a vertical list with `gap`.

---

## Part 1: Nested models (TypeScript in Angular)

### 1. A model inside a model
```ts
export interface Subtopic {
  readonly id: number;
  title: string;
  done: boolean;
}

export interface Topic {
  /* ...the fields from Day 21... */
  subtopics: Subtopic[];
}
```
`Subtopic[]` means "a list whose items are all `Subtopic`". Written as data it looks like boxes in boxes:
```
Topic 4
  title: 'Your first extra component'
  subtopics:
    { id: 1, title: 'Generate the Sidebar',     done: true  }
    { id: 2, title: 'Move its markup',          done: true  }
    { id: 3, title: 'Give it its own data',     done: false }
```
The compiler now checks every level: a subtopic with `done: 'yes'` does not build.

> QE comparison: it is the shape of a test suite JSON: suite, then cases, then steps. A tool that reads it must know every level.

### 2. Separate model files, and who may import whom
Each concept gets its own file: `subtopic.model.ts` and `topic.model.ts`. The topic file **imports** the subtopic file because a topic contains subtopics:
```ts
import { Subtopic } from './subtopic.model';
```
The subtopic file imports nothing. Imports should point one way, from the bigger thing to the smaller thing. If two files import each other you have drawn a circle, and a circle means the design needs another look. That is also why the event payload in step 3 carries **ids**, not a whole `Topic`: `Subtopic` must not need to know what a `Topic` is.

### 3. A typed event payload
Until now an output carried a single number: `completed = output<number>()`. Today the card must say **which subtopic of which topic** was ticked: two numbers. Loose pieces are easy to mix up, so give the pair a name:
```ts
export interface SubtopicToggle {
  readonly topicId: number;
  readonly subtopicId: number;
}

subtopicToggled = output<SubtopicToggle>();
this.subtopicToggled.emit({ topicId: this.topicId(), subtopicId });
```
In the parent, `$event` is then a `SubtopicToggle`, and `toggleSubtopic(event: SubtopicToggle)` refuses anything else. This is the "typed inputs and outputs" habit from the roadmap: the shape of what crosses the boundary between two components is written down once.

### 4. An input that is a list of objects
```ts
subtopics = input<Subtopic[]>([]);
```
The default `[]` means "no subtopics" when the parent forgets to pass any. The parent passes `[subtopics]="topic.subtopics"`. Remember the Day 18 rule: **an input signal only announces a change when the value it holds is a different object**. Keep that sentence in mind for step 6.

### 5. Required, optional, empty: three different statements
| Field | Meaning |
|---|---|
| `title: string` | there is always a title |
| `note?: string` | there may be no note at all (`undefined`) |
| `subtopics: Subtopic[]` | there is always a list, and it may have zero items |
Topic 5 has `subtopics: []`: "known to have none". Compare with "unknown": that would be `subtopics?: Subtopic[]`, and every reader would have to check for `undefined` before looking at the length. A list that may be empty is simpler to use than a list that may be missing. The decision is yours to defend (exercise 3).

### 6. Changing one deep item: copy the whole path
The card cannot change data (Day 14: events go **up**). The parent receives `{ topicId: 4, subtopicId: 3 }` and must produce a new `topics` list in which only that one subtopic differs. The path from the top to the change has four levels, and **each level is copied**:
```ts
this.topics.update((list) =>                      // level 1: the list
  list.map((t) =>                                  // level 2: each topic
    t.id !== event.topicId
      ? t                                          // not the topic we want: keep the SAME object
      : {
          ...t,                                    // a NEW topic with the same fields...
          subtopics: t.subtopics.map((s) =>        // level 3: its subtopics
            s.id === event.subtopicId
              ? { ...s, done: !s.done }            // level 4: a NEW subtopic with done flipped
              : s,                                 // other subtopics: SAME objects
          ),
        },
  ),
);
```
Read the comments slowly. Everything **off the path** keeps its identity (`t` and `s` are the old objects). Everything **on the path** is new. Why does that matter?
- `track topic.id` and Angular's checks work on identity: unchanged objects mean unchanged cards.
- An input signal compares with "is it the same object?". The card for topic 4 receives a **new** `subtopics` array, so its calculation re-runs. The card for topic 3 receives the **same** array, so nothing re-runs there.
- Nothing from the starting data is modified, so `Restore list` can safely start again from it.

### 7. The shortcut that breaks things
```ts
const sub = topic.subtopics.find((s) => s.id === id);
sub.done = !sub.done;          // changes the existing object in place
```
It is one line and it compiles. The checkbox itself flips because the browser flips it, so a quick test seems fine. But no signal was told, no input received a new object, and the starting data was changed too. Which parts of the screen go stale is exactly what exercise 1 asks you to find out. Day 16's rule applies one level deeper: **never change in place, build new**. A spread copy is **shallow** (Day 16): `{ ...t }` copies the top fields, but `t.subtopics` inside the copy still points at the **same** list. That is why a deep change needs the copy at every level, as above.

### 8. Totals across nested data
```ts
subtopicsTotal = computed(() => this.topics().reduce((n, t) => n + t.subtopics.length, 0));
subtopicsDone  = computed(() =>
  this.topics().reduce((n, t) => n + t.subtopics.filter((s) => s.done).length, 0));
```
`reduce(fn, 0)` walks a list keeping a running total: here, "the count so far, plus this topic's count". Both are `computed` (Day 17): the facts live in the topics, the totals are answers. With starter data: 10 subtopics, 9 done.

### 9. `any`, `unknown` and typed data
`any` switches the compiler off for a value: you may call anything on it and nothing is checked. Some functions hand you `any` without asking, for example `JSON.parse`. Your `loadFavorites` already shows the better habit:
```ts
const parsed: unknown = JSON.parse(raw);   // unknown: "I do not know yet, so I must check"
if (!Array.isArray(parsed)) { ... }
```
`unknown` is safe `any`: you cannot use it until you check what it is. A type written with `as` (for example `event.target as HTMLInputElement`) is **a promise to the compiler, not a check**. When HTTP arrives (Day 44) a response will be described with a model like `Topic[]`, but the model does not validate what really arrives; the same rule as Day 21 applies: trust types inside, check at the edge.

---

## Part 2: HTML for a tickable list

### 10. A checkbox with a label
```html
<label class="sub-item">
  <input type="checkbox" [checked]="sub.done" (change)="toggleSubtopic(sub.id)">
  <span>{{ sub.title }}</span>
</label>
```
- A `label` wrapped around an `input` makes the **text clickable** too, and screen readers read the text as the name of the checkbox. Never leave a checkbox without a label.
- `[checked]` sets the **property** (Day 6): `true` ticks it, `false` clears it. The plain attribute `checked="false"` would still tick it, the same trap as `disabled="false"`.
- `(change)` fires when the user ticks or clears the box (`(click)` also works, but `change` says what you mean).

### 11. A list inside a panel
The subtopics are items of the same kind, so they are a **list** (`ul` with `li`), not a stack of `div`s (Day 1). The whole block is shown only when the card is open (`@if (expanded())`, Day 18) and the list itself only when there are items (`@if (subtopics().length > 0)`), so an empty topic shows a sentence and no empty bullets.

---

## Part 3: CSS

### 12. Three small rules
| Rule | What it does |
|---|---|
| `.subtopics { flex-basis: 100%; padding-left: 28px; }` | the panel starts a new line inside the card's wrapping flex row (Day 18) and lines up with the details sentence |
| `.sub-list { list-style: none; display: flex; flex-direction: column; gap: 4px; }` | no bullets (the checkbox is the marker), small steady gaps |
| `.sub-item .done { color: #5b6b73; text-decoration: line-through; }` | a finished subtopic is muted and crossed out |
`text-decoration: line-through` draws a line through the text; it changes the look only, never the meaning, so the checkbox still carries the state for assistive software.

---

## Part 4: Read the feature piece by piece
1. `subtopic.model.ts` defines `Subtopic` and `SubtopicToggle`; `topic.model.ts` imports `Subtopic`.
2. `STARTER_TOPICS` in `app.ts` now carries `subtopics` for every topic; the compiler lists every topic that forgot.
3. `app.html` passes `[subtopics]="topic.subtopics"` and listens to `(subtopicToggled)="toggleSubtopic($event)"`.
4. In the card: `input<Subtopic[]>([])`, `subtopicLine` computed, `toggleSubtopic(id)` emits.
5. In `App`: `toggleSubtopic(event)` builds the new list, then `logAction`.
6. Two `computed` totals feed the topics line.
Trace one tick: checkbox `(change)` -> card method -> `emit` -> `App.toggleSubtopic` -> `topics.update` -> new list -> new inputs -> card's `subtopicLine` and the topics line refresh.

---

## Part 5: What the compiler catches, what it cannot
| Problem | Caught? |
|---|---|
| a topic without `subtopics` | yes |
| `done: 'yes'` | yes |
| `emit({ topicId: 4 })` (missing id) | yes |
| `sub.done = true` on a `readonly` field | yes (only if the field is `readonly`; `done` is not) |
| in-place change of `sub.done` | **no**: `done` is not `readonly`, so it compiles |
| two subtopics with the same id inside one topic | no |
| a subtopic with an empty title | no |
Whether `done` should be `readonly` is a design question (exercise 1 shows what the compiler would then force).

## Common problems
- **Terminal: property `subtopics` is missing in type ...** A starter topic or the "Add topic" code has no list. Add `subtopics: []`.
- **A tick changes the box but not the line "2 of 3".** The data was changed in place, or the output was not connected.
- **Ticking in one topic changes another.** The `map` compares the wrong ids; both ids must match.
- **`Cannot find name Subtopic`.** Missing `export` or `import` of the model.
- **The empty topic shows an empty list.** The `@if (subtopics().length > 0)` is missing.
- **Restore list does not restore the ticks.** Something changed the starting data in place.

## Recap
- A model can contain other models; give each its own file and keep imports one-way.
- Type what crosses a boundary: `SubtopicToggle` for the event, `Subtopic[]` for the input.
- To change something deep, copy every level on the path; leave the rest as it is.
- `reduce` and `computed` give totals; `unknown` beats `any`; `as` is a promise, not a check.

## Next
Open `requirements.md`.
