# Day 19: Buttons That Change State (signal-based state changes)

![What we build today](ui.svg)

By now you own every ingredient: signals hold state, `set` and `update` change it, `computed` derives answers. Today you put them together in the way almost every screen is built: **an event changes a small amount of state, and everything else is derived from it.** You will build an action bar for the selected topic (`Start lesson`, `Pause`, `Mark complete`, `Remove selected`), an `Add topic` button, a `Hide done topics` toggle and a counter, and you will decide for each one what the *minimal* state is.

## What you will learn
**Angular:** event to signal update to derived screen; toggle, counter, add, remove, object update; minimal state; derived availability with `computed`; `?.` and `??`; a filtered view as a computed.
**HTML:** `role="group"` with a label, `aria-pressed` on a toggle, what `disabled` does to the keyboard.
**CSS:** `margin-left: auto` in a flex row, styling a pressed toggle.

---

## Part 1: The pattern (Angular)

### 1. Event, update, derive
```
press button -> method runs -> one signal changes -> computed values refresh -> the screen follows
```
You write the first three arrows. Angular does the rest. The more of the screen you can describe as *derived*, the fewer places can disagree.

### 2. Minimal state: keep facts, derive the rest
A **fact** is something the screen cannot work out from other things. A **derived** value can be calculated. Sort today's app:
| Fact (signal) | Derived (computed) |
|---|---|
| `topics`, `favoriteIds`, `selectedId` | `selectedTopic`, `selectedTitle` |
| `hideDone`, `selectedTrack` | `visibleTopics`, the four tile numbers |
| `lastAction`, `actionCount` | `canStart`, `canPause`, `canComplete`, `canRemove` |
Whenever you are tempted to add a new signal, first ask "can I calculate this?". If yes, it is a `computed`.

### 3. Which update method?
| Pattern | Written | Why |
|---|---|---|
| Replace | `lastAction.set('...')` | new value does not depend on the old |
| Toggle | `hideDone.update(hidden => !hidden)` | new value is the opposite of the old |
| Counter | `actionCount.update(n => n + 1)` | new value is the old plus one |
| Add to list | `topics.update(list => [...list, topic])` | new array containing the old items |
| Remove from list | `topics.update(list => list.filter(...))` or `set(remaining)` | new array without one item |
| Change one item | `topics.update(list => list.map(...))` with `{ ...t, status }` | new array, new object |

### 4. A toggle
`hideDone.update((hidden) => !hidden)` flips `false` to `true` and back. It is a signal because the screen shows it (the button looks pressed, the list changes).

### 5. A counter
Every call to `logAction` runs `actionCount.update((n) => n + 1)`. Because the new value is "old plus one", `update` is the right tool; writing `set(actionCount() + 1)` also works here, but `update` makes the intent clear and cannot read a stale value.

### 6. Add and remove
```ts
addTopic(): void {
  const nextId = Math.max(0, ...this.topics().map((t) => t.id)) + 1;
  const topic: Topic = { id: nextId, title: 'New topic ' + nextId, status: 'todo', minutes: 30, level: 'Easy' };
  this.topics.update((list) => [...list, topic]);
  this.selectedId.set(nextId);
  this.logAction('Added', nextId);
}
```
- `map((t) => t.id)` gives all ids; `...` spreads them as separate arguments to `Math.max`; the `0` makes the answer 0 when the list is empty, so the next id is 1.
- The new id is **calculated from the data**, not kept in a counter signal that could drift out of step.
- The new topic is selected, so the action bar immediately works on it.
`removeSelected` filters the topic out, removes its id from the favorites, and selects the first remaining topic (or nothing).

### 7. The id reuse trap
Remove the topic with the highest id, then add a topic: the new topic receives **the same id again** (`max + 1`). If the removed topic was a favorite and its id still sat in `favoriteIds`, the new topic would appear starred without anyone starring it. The fix used today: when a topic is removed, also remove its id from the favorites. The other fix is to never reuse an id (keep a counter), which costs one more fact. Exercise 2 asks you to choose and explain.

### 8. Availability is derived, not stored
```ts
selectedTopic = computed(() => this.topics().find((t) => t.id === this.selectedId()));
canStart = computed(() => this.selectedTopic()?.status === 'todo');
canPause = computed(() => this.selectedTopic()?.status === 'in-progress');
```
A button is enabled or disabled **because of** the selected topic's status. Storing `startEnabled = true` and updating it in each method is the Day 08 tile that lies, waiting to happen. As computed values the buttons are correct after *every* change: pressing a row button, `Reverse order`, `Clear list`, anything.

### 9. `?.` and `??`
`this.selectedTopic()?.status` means "if there is a selected topic, take its `status`; if not, give `undefined` and do not crash". `a ?? b` means "`a`, unless it is `undefined` or `null`, then `b`". The first one **short-circuits**: when the left side is empty the right side is never touched. Both exist to handle "nothing selected" without an `if` ladder.

### 10. A filtered view is a computed
```ts
visibleTopics = computed(() =>
  this.hideDone() ? this.topics().filter((t) => t.status !== 'done') : this.topics());
```
The template loops over `visibleTopics()`. The **full** list stays in `topics`, so the tiles still count everything. Number chips, `First` and `Last` follow the visible list because they come from the loop (Day 11). `Select next` also steps through the visible list, so it never lands on a hidden row.

### 11. Two reasons for an empty list
The `@empty` block used to say "You cleared the list". With the filter on and every topic done, the list is empty for a **different** reason. The block now asks `topics().length === 0` and shows the right sentence for each case. An empty state that blames the wrong cause is a defect (Day 10, exercise 3).

---

## Part 2: HTML for a group of buttons

### 12. A labelled group
```html
<div class="action-bar" role="group" aria-label="Actions for the selected topic">
```
`role="group"` plus `aria-label` tells a screen reader "these buttons belong together and are about the selected topic".

### 13. `disabled` and the keyboard
A disabled button is skipped by `Tab` and cannot be pressed. That is right for "Pause" when nothing is in progress. Make sure the page also shows **why** (the `Selected topic: ...` line and the badge do that) so a user is not left guessing.

### 14. A toggle is a button with `aria-pressed`
`[attr.aria-pressed]="hideDone()"` gives `"true"` or `"false"`. The label stays `Hide done topics`; assistive software adds "toggle button, pressed" itself. (Do not change the label **and** the state: that reads as a double negative.)

---

## Part 3: CSS you add

### 15. Push one button to the right
```css
.action-bar .spaced { margin-left: auto; }
```
In a flex row an `auto` margin absorbs all the free space on its side. `Add topic` and everything after it move to the right edge, leaving a gap between the selection actions and the list actions.

### 16. A pressed look
```css
.secondary[aria-pressed='true'] { background: #15965f; color: #ffffff; }
```
Same technique as the star on Day 16: style from the attribute assistive software reads.

---

## Part 4: Read `removeSelected` piece by piece
1. `const id = this.selectedId();` read the fact.
2. `if (id === null || !this.canRemove()) return;` guard: nothing selected, nothing to do.
3. `this.logAction('Removed', id);` write the log **before** the topic disappears (the log looks the title up).
4. `const remaining = ...filter(...)` build the new list without that topic.
5. `this.topics.set(remaining);` announce it.
6. `this.favoriteIds.update(ids => ids.filter(...))` the id leaves the favorites too.
7. `this.selectedId.set(...)` select something sensible: the first remaining topic or `null`.
Which of the seven lines would you remove if it were acceptable for a removed topic to stay a favorite? Which tile numbers change as a result of this one method?

---

---

## Part 5: Trace five presses

Start from the starter data, topic 1 selected, nothing hidden. Write down, for each press, which **facts** change and what the screen then shows. Compare with the right-hand column afterwards.

| Press | Facts that change | What follows |
|---|---|---|
| `Select next` twice | `selectedId` 1 to 3 | ring on row 3; `Start lesson` disabled (done); `Mark complete` disabled |
| `Select next` twice more | `selectedId` 3 to 5 | `Start lesson` and `Mark complete` enabled, `Pause` disabled |
| `Start lesson` | `topics` (topic 5 becomes in progress), `lastAction`, `actionCount` 0 to 1 | badge changes; tiles 3, 2, 0; `Pause` enabled, `Start lesson` disabled |
| `Mark complete` | `topics`, `lastAction`, `actionCount` 2 | tiles 4, 1, 0 and 80%; `Mark complete` and `Pause` disabled |
| `Hide done topics` | `hideDone` true | list shows one row; chips read 1; tiles unchanged; selection line ends with `(hidden)` |
Notice that no press touches a button's enabled state, a tile, a chip or a badge directly. Each press changes one or two facts and the derived values do the rest.

### 17. The same list of presses as a test
A QE would script this: arrange (starter data), act (the five presses), assert (the right column). Each row is one assertion about the screen. Writing it as a table first is the cheapest way to design the test.

## Common problems
- **A button stays enabled after the topic changed.** The availability is stored, not computed.
- **Terminal: object is possibly `undefined`.** `selectedTopic()` can be empty; use `?.`.
- **New topics reuse an old id and appear starred.** Favorites were not cleaned on removal.
- **`Select next` lands on a row nobody can see.** It steps through all topics instead of the visible ones.
- **The empty message blames the wrong cause.** One `@empty` text for two reasons.
- **The toggle looks pressed but nothing changes.** The list still loops over `topics()`.

## Recap
- Event, small signal update, everything else derived.
- Facts in signals, answers in `computed`; availability is an answer.
- Replace with `set`; toggle, count, add, remove and object change with `update`.
- Derive new ids from the data and clean up what points at removed items.

## Next
Open `requirements.md`.
