# Day 17: Numbers That Work Themselves Out (computed signals)

![What we build today](ui.svg)

A dashboard shows totals: how many topics are finished, how many are under way, what percentage is done. These numbers are not facts you enter; they are **answers worked out from the topics**. Day 08 told you the rule: store a fact once, derive the rest. Today you get the proper tool for deriving from signals: `computed`. Four stat tiles will follow the list without a single line of code that says "update the tile".

## What you will learn
**Angular:** `computed()`, dependency tracking, read-only values, a computed that reads another computed, computed versus a getter or a method.
**HTML:** a tile made of plain elements, a progress bar that is announced to assistive software.
**CSS:** `display: grid`, `grid-template-columns: repeat(4, 1fr)`, the `fr` unit, `font-variant-numeric`.

---

## Part 1: Computed signals (Angular)

### 1. A formula in a box
```ts
doneCount = computed(() => this.topics().filter((t) => t.status === 'done').length);
```
`computed` takes a **function** and returns a read-only signal. Read it like any signal: `doneCount()`. The function describes *how to get the answer*; Angular decides *when* to run it.

> QE comparison: it is a spreadsheet cell with a formula. You never type the total; you type the formula once and the cell stays right whenever the cells it refers to change.

### 2. Dependency tracking: Angular watches what you read
While the function runs, Angular notes every signal it **reads** (`this.topics()` here). Those are the computed's **dependencies**. When one of them changes, the computed is marked "stale". You never declare dependencies: reading is declaring.

### 3. Lazy and cached
- **Lazy:** a computed does nothing until something reads it.
- **Cached:** after it runs, the answer is remembered. Reading it again without a change returns the remembered answer instantly.
- **Refreshed:** after a dependency changes, the next read runs the function again.
Compare with a method called from the template: `countDone()` runs again on every screen check, whether or not the topics changed (you will count this in exercise 3).

### 4. Computed from computed
```ts
notStartedCount = computed(() => this.topics().length - this.doneCount() - this.inProgressCount());
```
Computed values can read other computed values. The chain is rebuilt automatically when the source changes.

### 5. Division by zero and empty lists
```ts
percentDone = computed(() => {
  const total = this.topics().length;
  return total === 0 ? 0 : Math.round((this.doneCount() / total) * 100);
});
```
With zero topics `0 / 0` is `NaN` (not a number) and the tile would print `NaN%`. The guard says: no topics means 0%. `Math.round` removes the decimals. Every formula needs the question "what if the list is empty?".

### 6. What counts as "not started"?
The statuses are `done`, `in-progress`, `todo`, and anything unexpected (Day 10's `blocked`). If the tiles must **add up to the total**, then "not started" has to mean "everything that is neither done nor in progress". That is a decision about meaning, written as subtraction. Another choice is a fourth tile called `Other`. Neither is wrong; an unexplained gap is.

### 7. Computed values are read-only
`doneCount.set(3)` does not compile: a computed has no `set`. The number can only be what the formula says. To change it, change its source (the topics).

### 8. Computed, getter or method?
| | Runs when | Remembers answer | Knows what it depends on |
|---|---|---|---|
| Method `countDone()` in the template | every screen check | no | no |
| Getter `get doneCount()` | every screen check | no | no |
| `computed` | only after a dependency changed, and only when read | yes | yes |
Today a getter looks fine because the list is five items. With thousands of rows, or with an expensive formula, running on every screen check is waste.

### 9. When a computed goes stale
A computed only reacts to **signals**. Two ways to fool it:
1. It reads a **plain property** (`this.savedMinutes`): changes are not announced, so the answer is not refreshed.
2. You change an object **in place** (`topic.status = 'done'`): the `topics` signal is never told, so `doneCount` keeps its remembered answer.
The second one is why Day 16 insisted on new arrays and objects. Exercise 2 shows the symptom: the badge changes, the tile does not.

### 10. No side effects
A computed's function must only **calculate and return**. Do not write to signals or touch the page inside it. Work that has to *do* something (log, set the tab title) belongs in `effect` (Day 20).

---

## Part 2: HTML for a tile

### 11. A tile is a few plain elements
```html
<div class="tile">
  <span class="tile-num">{{ doneCount() }}</span>
  <span class="tile-label">Completed</span>
</div>
```
A `div` for the box, two `span`s for the number and its label. A screen reader reads "3 Completed". Keep the label as real text; never put it in an image.

### 12. The percent bar again
```html
<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"
     [attr.aria-valuenow]="percentDone()" aria-label="Topics done">
  <div class="bar-fill" [style.width.%]="percentDone()"></div>
</div>
```
Day 07's progress bar, fed by a computed. The CSS classes `.bar` and `.bar-fill` already exist; nothing new to write.

---

## Part 3: CSS you add

### 13. A grid of four equal tiles
```css
.tiles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
```
`display: grid` lays children out in rows **and** columns. `grid-template-columns` lists the column widths; `1fr` means "one share of the free space", so `repeat(4, 1fr)` is four equal columns. Flexbox (Day 02) lays things out along **one** line; grid is for two-dimensional layouts. For four equal tiles in a row either works; try `display: flex` with `flex: 1` on each tile and compare.

### 14. Digits that do not wobble
`font-variant-numeric: tabular-nums` gives every digit the same width, so a changing number does not make its neighbours jump.

---

## Part 4: Read `percentDone` piece by piece
1. `computed(() => { ... })`: a formula is being registered; nothing runs yet.
2. `const total = this.topics().length;`: reads `topics`, so `topics` is now a dependency.
3. `total === 0 ? 0 : ...`: with an empty list the answer is 0 and `doneCount` is **not** read in that run. A computed's dependencies can change from run to run: only what was actually read counts.
4. `this.doneCount() / total * 100`: reads `doneCount`, another computed, which in turn reads `topics`.
5. `Math.round(...)`: turns `66.666...` into `67`.
Press `Complete` on topic 5 with the starter data (3 of 5 done): what does the tile show? And with 4 of 5 done?

---

## Part 5: The dependency picture

```
topics ---------> doneCount ----------> percentDone
   |                  |
   |                  +----------------> notStartedCount
   +----> inProgressCount -------------> notStartedCount
```
Each arrow reads "is read by". Press `Complete` on a topic: `topics` changes, so `doneCount` and everything downstream is marked stale. They are recalculated only **when something reads them**, and the screen reads them all. Typing in the search box touches none of these signals, so none of the formulas runs.

Draw the same picture for `selectedTitle`: it reads `selectedId` and `topics`. What marks it stale?

### 15. A QE reading
A computed value is a **test oracle that lives in the app**: given the data, the answer is defined by one formula. If a tile ever shows a wrong number there are two suspects: the formula and the source data. A stored counter adds a third: the code that was supposed to keep it in sync.

---

## Common problems
- **Tile shows `NaN%`.** Division by zero on an empty list: add the guard.
- **Terminal: `doneCount` is not callable / expression not callable.** You wrote `{{ doneCount }}`; read with `doneCount()`.
- **Terminal: property `set` does not exist on type `Signal`.** A computed is read-only.
- **A tile does not change after Complete.** The topic was changed in place, or the computed reads a plain property.
- **Counts do not add up to the total.** `Not started` does not include unexpected statuses.
- **The four tiles have different widths.** Missing `repeat(4, 1fr)`.

## Recap
- `computed(() => formula)`: derived, read-only, lazy and cached.
- It tracks the signals it reads, so it needs signals (and new objects) to stay fresh.
- Always guard the empty case.
- Store the fact (topics); derive the answer (counts).

## Next
Open `requirements.md`.
