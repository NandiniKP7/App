# Day 15: State That Tells Angular It Changed (writable signals, part 1)

![What we build today](ui.svg)

So far every changing value in `App` was an ordinary property: `selectedTrack = 'Angular'`. It works, because after each click Angular re-checks the whole screen. Today you meet a **signal**: a value wrapped in a small box that **announces when it changes**. Angular can then know exactly what depends on what. You will use one for "which topic is selected" and add a `Select next` button.

## What you will learn
**Angular:** `signal()`, `WritableSignal`, reading with `()`, writing with `.set()`, signals versus plain properties, `[attr.aria-current]` with `null`.
**HTML:** `aria-current` to say "this item is the current one".
**CSS:** `box-shadow` as a ring that does not move the layout.

---

## Part 1: Signals (Angular)

### 1. A property is a value; a signal is a value with a wire
```ts
selectedId = signal<number | null>(1);
```
`signal(1)` creates a box holding `1`. Anything that **reads** the box is remembered. When the box changes, everything that read it is told. A plain property cannot do that: it just sits there and Angular has to check it again and again.

> QE comparison: a plain property is a variable you poll; a signal is an event source you subscribe to without writing the subscription.

### 2. The type
`signal<number | null>(1)` says the box holds a number **or** `null` ("nothing selected"). Without the type argument TypeScript would assume only numbers and refuse `set(null)`. `number | null` is a **union type**: either of the two.

### 3. Read: call it
```ts
const id = this.selectedId();       // 1
```
```html
<li [class.selected]="topic.id === selectedId()">
```
Same habit as inputs on Day 12: **round brackets read**. The box is `selectedId`, its content is `selectedId()`. This is not an accident: an `input()` is a signal too, one that the parent fills.

### 4. Write: `set`
```ts
this.selectedId.set(3);
```
`set` puts a new value in the box and tells every reader. You never write `this.selectedId = 3`: that would **throw the box away** and put a number where a box is expected; TypeScript refuses it ("a number is not assignable to a writable signal").

### 5. Signal or plain property?
| | Plain property | Signal |
|---|---|---|
| Read in class | `this.x` | `this.x()` |
| Read in template | `x` | `x()` |
| Write | `this.x = 5` | `this.x.set(5)` |
| Angular knows what changed | no, re-checks everything | yes |
| Can feed `computed` and `effect` (Days 17, 20) | no | yes |
Be honest about today: in this app **both would repaint** after a click, because Angular's default setup re-checks after every event. Signals pay off when you add `computed` (Day 17), `effect` (Day 20) and faster change detection (Day 71). Learning the habit now means no rewrite later.

### 6. The forgotten brackets
`{{ selectedId }}` shows text such as `[Signal: 1]` rather than the number (exact wording: check what your version prints). `topic.id === selectedId` compares a number with a box; it is never true, and TypeScript may report it as a comparison that can never match. Brackets read; no brackets means the box itself.

### 7. Choosing the next one
```ts
selectNext(): void {
  const ids = this.topics.map((t) => t.id);
  if (ids.length === 0) {
    return;
  }
  const current = this.selectedId();
  const at = current === null ? -1 : ids.indexOf(current);
  this.selectedId.set(ids[(at + 1) % ids.length]);
}
```
- `map` makes a new array holding only the ids.
- `indexOf` gives the position of the current id, or `-1` if it is not there.
- `(at + 1) % ids.length` moves one step and **wraps** to 0 after the last (`%` is the remainder: `5 % 5` is `0`).
- With nothing selected, `-1 + 1` is `0`: the first topic. Edge cases are decisions you can read in the code.

### 8. One fact, derived text
The line `Selected topic: ...` does not store a title; it calculates it from `selectedId()` and `topics` each time (a getter, Day 08). One stored fact, many derived views. On Day 17 `computed` does this job more cleverly.

### 9. Converting `selectedTrack`
Exercise 2 asks you to turn `selectedTrack` into a signal without changing what the screen does. Every place that wrote or read it must change: that is a good way to feel what a signal costs and what the compiler finds for you.

---

## Part 2: HTML to say "current"

### 10. `aria-current`
Colour alone should never be the only signal (Day 10). Screen readers learn which item is selected from an attribute:
```html
<li [attr.aria-current]="topic.id === selectedId() ? 'true' : null">
```
When the expression gives `null`, Angular **removes** the attribute; when it gives `'true'` the attribute is present. `aria-current="true"` means "the current item within a set". Check in Elements: it appears on exactly one `li`.

---

## Part 3: CSS you add

### 11. A ring that does not push things around
```css
.topic-row.selected {
  border-color: #15965f;
  box-shadow: 0 0 0 2px #15965f;
}
```
A border changes the size of a box (Day 02); a `box-shadow` with no blur and a 2px spread draws an extra ring **outside** it without moving the neighbours. The four numbers are: horizontal offset, vertical offset, blur, spread.

---

## Part 4: Read the click piece by piece
1. Press `Select next`. The button's `(click)` calls `selectNext()`.
2. The method reads the signal (`this.selectedId()`), works out the next id and calls `set`.
3. Angular sees that `selectedId` changed.
4. Every template spot that **read** `selectedId()` is refreshed: the ring, the `aria-current` attribute and the `Selected topic: ...` line (through `selectedTitle`).
5. Nothing else needs to be told. That is the point.

Predict before you press: the app starts with topic 1 selected. After three presses, which topic is selected? After seven?

### 12. What the buttons must do about the selection
`Clear list` sets the selection to `null` (there is nothing to select) and `Restore list` sets it back to `1`. `Select next` is disabled while the list is empty. Each of these is a small decision; write down yours in exercise 3.

---

## Part 5: A signal in plain TypeScript (to see the idea)

This is **not** Angular's real code; it is a toy so you can see what "announces when it changes" means:
```ts
class Box<T> {
  private listeners: Array<() => void> = [];
  constructor(private value: T) {}
  get(): T {
    return this.value;
  }
  set(next: T): void {
    this.value = next;
    this.listeners.forEach((fn) => fn());
  }
  watch(fn: () => void): void {
    this.listeners.push(fn);
  }
}

const selected = new Box<number | null>(1);
selected.watch(() => console.log('screen updated, now', selected.get()));
selected.set(3);   // prints: screen updated, now 3
```
- `get()` is what `selectedId()` does: hand back the content.
- `set()` stores the new value, then calls everybody who asked to be told.
- `watch()` is the "please tell me" part. In Angular **you never write it**: whenever a template or a `computed` reads `selectedId()`, Angular registers it as a watcher for you. That automatic bookkeeping is the whole reason to prefer signals.

A plain property has no `watch`: `this.selected = 3` changes memory and nothing more. Angular's default behaviour is to re-check every template after each event, which is why plain properties seem to work.

### 13. Where signals live
Put a signal in the class that **owns** the fact. `selectedId` lives in `App` because `App` owns the list. A card that only needs to *show* "I am selected" would receive a plain input (a later day passes it down), never its own copy.

## Common problems
- **Terminal: type `number` is not assignable to type `WritableSignal`.** You wrote `selectedId = 3` instead of `selectedId.set(3)`.
- **Screen shows `[Signal: ...]`.** Missing brackets in the template.
- **Nothing is ever highlighted.** `topic.id === selectedId` without brackets.
- **`Select next` jumps to the first row every time.** The current id is not found (`indexOf` gives -1); check ids and the `null` case.
- **Ring makes the list jump.** You used a thicker `border` instead of `box-shadow`.

## Recap
- `signal(initial)` makes a box; `x()` reads; `x.set(v)` writes.
- Never assign to a signal property with `=`.
- A signal tells Angular what changed; it pays off with `computed`, `effect`, and later optimisations.
- Show state with an attribute (`aria-current`), not just colour.

## Next
Open `requirements.md`.
