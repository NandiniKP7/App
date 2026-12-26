# Day 16: Changing Lists and Objects Safely (writable signals, part 2)

![What we build today](ui.svg)

Yesterday's signal held one number. Real screens hold **lists** and **records**: the list of topics, the list of favorites, a topic with a status. Today the whole topics list becomes a signal, the card buttons start doing real work (`Start` and `Complete` change a status), every row gets a favorite star, and you learn the one rule that keeps signals honest: **never change a value in place; build a new one.**

## What you will learn
**Angular:** `signal<Topic[]>()`, `update()`, `set()` versus `update()`, immutable updates with spread, `map`, `filter`, `includes`; passing a favorite flag down and an event up.
**HTML:** a toggle button with `aria-pressed`.
**CSS:** styling by attribute (`[aria-pressed='true']`).

---

## Part 1: Signals that hold lists and objects (Angular)

### 1. Any type fits in the box
```ts
topics = signal<Topic[]>([...STARTER_TOPICS]);
favoriteIds = signal<number[]>([]);
```
`signal<Topic[]>(...)` is a box holding a list of topics. Read it with `topics()`, so the template now says `@for (topic of topics(); ...)` and `topics().length`. Same habit as yesterday.

### 2. `set` or `update`?
| Method | Use it when | Example |
|---|---|---|
| `set(value)` | the new value does not depend on the old one | `topics.set([])` (Clear) |
| `update(fn)` | the new value is worked out **from** the old one | `topics.update(list => [...list].reverse())` |
`update` hands you the current value and expects the new one back. It reads and writes in one step, so nothing can slip between them.

### 3. The rule: never change in place
A signal notices a change when you give it a **different** value. For lists and objects "different" means a **different object in memory** (a different reference), not different contents. If you change the same array in place and hand it back, the signal sees the same object and is **not** told.
```ts
// wrong: same array comes back
this.topics.update(list => { list.reverse(); return list; });
// right: a copy first
this.topics.update(list => [...list].reverse());
```
`[...list]` makes a new array holding the same items. Today the wrong version may still seem to work, because Angular re-checks the template after every click. It breaks as soon as something depends on the signal (Day 17).

### 4. Which array methods change in place?
| Change the array itself (copy first) | Return a new array (safe) |
|---|---|
| `push`, `pop`, `shift`, `unshift` | `map`, `filter`, `slice` |
| `splice`, `sort`, `reverse` | `concat`, spread `[...a, x]` |
Sorting by time is therefore `[...list].sort((a, b) => a.minutes - b.minutes)`: copy, then sort the copy. The comparison function returns a negative number when `a` should come first.

### 5. Changing one object inside the list
```ts
setStatus(id: number, status: string): void {
  this.topics.update((list) => list.map((t) => (t.id === id ? { ...t, status } : t)));
}
```
- `list.map(...)` builds a **new list** by visiting every topic.
- `t.id === id ? ... : t` keeps every other topic as it is.
- `{ ...t, status }` builds a **new object**: copy every field of `t`, then replace `status`. `status` alone is shorthand for `status: status`.

### 6. The trap hiding in Day 10: a copy is only one level deep
`restoreList` uses `[...STARTER_TOPICS]`. That copies the **array**, but the topic **objects inside** are the very same objects as in `STARTER_TOPICS`. If you change a topic object in place (`topic.status = 'done'`), you also changed the starter data, and `Restore list` brings back the changed topic. A copy of the array is a **shallow copy**. With `{ ...t, status }` the original object is never touched. Exercise 2 makes you see this with your own eyes.

### 7. Favorites: store the id, not the topic
```ts
toggleFavorite(id: number): void {
  this.favoriteIds.update((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
}
```
Remove the id if it is there (`filter` keeps everything except it), add it if it is not (`[...ids, id]`). If you stored whole topics in a favorites list you would keep a **second copy** of each topic that goes stale when its status changes: Day 08's tile that lies. One fact in one place: the topic lives in `topics`; the favorites list only holds ids.

### 8. Down and up again
The card gets `[isFavorite]="favoriteIds().includes(topic.id)"` (a true/false input). When the star is pressed it announces `favoriteToggled` with its id. `App` changes the data; the new value flows down. Inputs down, events up, as on Day 14. The card never flips its own star.

### 9. Start and Complete now change data
`Start` calls `setStatus(id, 'in-progress')` and `Complete` calls `setStatus(id, 'done')`, then both still write the log line. Press `Complete` on a topic and watch the badge turn to `Done`, `Start` and `Complete` vanish and `Review` appear: all of it from one changed object, because Day 10's `@if` and `@switch` follow the data.

---

## Part 2: HTML for a toggle

### 10. A star is a button with two states
```html
<button type="button" class="fav" [attr.aria-pressed]="isFavorite()"
        [attr.aria-label]="'Favorite ' + name()" (click)="favoriteToggled.emit(topicId())">
  {{ isFavorite() ? '★' : '☆' }}
</button>
```
`aria-pressed="true"` or `"false"` tells assistive software that this is a **toggle button** and which way it is set. The symbol changes shape (filled or outlined), so colour is not the only signal. The `aria-label` names the topic, as on Day 14.

---

## Part 3: CSS you add

### 11. Style by attribute
```css
.fav { background: none; border: none; font-size: 22px; cursor: pointer; color: #5b6b73; }
.fav[aria-pressed='true'] { color: #15965f; }
```
`[aria-pressed='true']` selects an element that **has that attribute with that value**. The look follows the same attribute assistive software reads, so the two can never disagree.

---

## Part 4: Read one press piece by piece
1. Press the star on topic 4. The card runs `favoriteToggled.emit(4)`.
2. `App` runs `toggleFavorite(4)`; `update` receives `[2]` and returns `[2, 4]`, a **new array**.
3. `favoriteIds` is a different object, so readers are told.
4. The template re-reads `favoriteIds().includes(topic.id)` for each row; row 4 now passes `true` to its card.
5. The card shows `★`, sets `aria-pressed="true"`, and the line above the list says `2 favorites`.
Press the star on topic 4 again: which line of `toggleFavorite` runs this time?

---

## Part 5: Every change in the Topics section, in one table

| Button / event | Signal changed | Method | New value built with |
|---|---|---|---|
| Clear list | `topics` | `set` | `[]` |
| Restore list | `topics` | `set` | `[...STARTER_TOPICS]` |
| Reverse order | `topics` | `update` | `[...list].reverse()` |
| Sort by time | `topics` | `update` | `[...list].sort(...)` |
| Start / Complete | `topics` | `update` | `list.map(...)` with `{ ...t, status }` |
| Star pressed | `favoriteIds` | `update` | `[...ids, id]` or `ids.filter(...)` |
| Select next | `selectedId` | `set` | the next id from `ids` |
Six rows use a new array or object, one replaces with a plain value. If you ever see `push`, `splice`, `sort` or `reverse` called directly on `this.topics()`, that is the line to question.

### 12. Two names for one array
In plain TypeScript this shows what "in place" means:
```ts
const a = [3, 1, 2];
const b = a;          // not a copy: b is another name for the same array
b.sort();
console.log(a);       // [1, 2, 3]  a changed too
const c = [...a].sort((x, y) => y - x);
console.log(a, c);    // a is untouched; c is [3, 2, 1]
```
`const b = a` copies the **name**, not the contents. A signal that is handed the same array under a different name has nothing new to announce.

### 13. Why not just use a plain array and `push`?
It does work in a tiny app. The cost shows when many things depend on the list (counts, filters, saved copies): every one of them must be told by hand to look again, and one forgotten update becomes a screen that lies. Signals with immutable updates move that bookkeeping out of your head and into Angular.

## Common problems
- **Terminal: property `length` does not exist on type `WritableSignal`.** You wrote `topics.length`; it is `topics().length`.
- **Terminal: argument of type `Topic[]` ... `this.topics = [...]`.** Use `.set(...)`.
- **Sorting does nothing, or the list changes in the wrong places.** You sorted the signal's own array; copy first.
- **Restore brings back a changed topic.** A topic object was changed in place.
- **Star flips but the count line does not.** The line reads a different list than the one you update.
- **Both `Start` and `Review` show.** The `@if`/`@else` in the card was edited incorrectly.

## Recap
- `set` replaces; `update` calculates from the old value.
- Lists and objects: build **new** ones (`[...]`, `map`, `filter`, `{ ...obj }`).
- A copy of an array is shallow: the objects inside are shared.
- Store ids, not copies; owners change data, children announce.

## Next
Open `requirements.md`.
