# Day 20: Doing Something When a Signal Changes (effect)

![What we build today](ui.svg)

So far every signal feeds **the page**: values become text, classes, buttons. Sometimes a change must reach **outside** the page: the browser tab's title, the console, the browser's storage. `computed` cannot do that (it only calculates). The tool for it is `effect`: *"whenever any signal I read changes, run this code again."* It is powerful and easy to overuse, so today is as much about **when not to** use it.

## What you will learn
**Angular:** `effect()`, where it may be created, automatic dependency tracking, side effects, cleanup with `onCleanup`, computed versus effect, when not to use `effect`.
**HTML:** the page `<title>` (what `document.title` changes), the `code` element.
**CSS:** a monospace "debug" line.

---

## Part 1: Effects (Angular)

### 1. Computed calculates; effect acts
| | `computed` | `effect` |
|---|---|---|
| Purpose | produce a value | **do something** with values |
| Result | a signal you read | nothing |
| Allowed to touch the outside world | no | yes |
| Runs | when read after a change | after the screen has been checked, when a signal it read changed |
> QE comparison: `computed` is an assertion's expected value; `effect` is a listener that writes a log or a file.

### 2. The first effect
```ts
constructor() {
  effect(() => {
    console.log('Selected topic is now:', this.selectedTitle());
  });
}
```
The function runs **once at the start** and then **again whenever a signal it read changes**. Which signals? The ones read **while it runs**: here `selectedTitle()` (and, through it, `selectedId` and `topics`). You never list dependencies.

### 3. Where an effect may be created
An effect needs to belong to something Angular can end later, such as a component. So create it in the **constructor** or in a **field initializer**, where Angular knows which component is being built. Calling `effect(...)` from a button handler fails with an error saying it is not allowed outside an injection context (a place where Angular can hand out services; Day 28). When the component is destroyed, its effects stop on their own.

### 4. Side effects: the legitimate jobs
A **side effect** is anything that reaches outside the calculation. Good jobs for `effect`:
- write to the console while you investigate (logging);
- set `document.title` (the text on the browser tab);
- save to the browser's `localStorage`;
- call code that is not written for Angular (a chart library).
```ts
effect(() => {
  document.title = this.tabTitle();
});
```
`tabTitle` is a `computed` that builds the text (`LearnBuddy · 80% done`); the effect only **pushes it outside**. Value in a computed, delivery in an effect.

### 5. Effects wait for a quiet moment
An effect does not run in the middle of your method. If a method changes three signals in a row, the effect runs **once** afterwards, with the final values. You also cannot rely on the exact moment, so do not write code that needs an effect to have run "by now".

### 6. A computed in the middle can stop an effect
The first effect reads `selectedTitle()`, a computed. When you press `Reverse order`, `topics` changes, so `selectedTitle` is recalculated, but it gives **the same text** as before. A computed whose answer did not change tells nobody, so the effect does **not** run. You will test this prediction in exercise 1.

### 7. Cleanup
Some effects start something that must be stopped before the next run:
```ts
effect((onCleanup) => {
  const title = this.selectedTitle();
  const timer = setTimeout(() => console.log('Settled on:', title), 1000);
  onCleanup(() => clearTimeout(timer));
});
```
`onCleanup` registers a function that runs **before the effect runs again** and when the component is destroyed. Press `Select next` four times quickly: each press cancels the previous timer, so only one `Settled on:` line appears, one second after the last press. Without the cleanup you would get four.

### 8. Saving favorites, and the first-run trap
```ts
favoriteIds = signal<number[]>(loadFavorites());   // load first

effect(() => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
});
```
`localStorage` keeps small texts in the browser, per site, until cleared. `JSON.stringify` turns an array into text (`[2,5]`); `JSON.parse` turns it back. **Because an effect runs once at the start**, if the signal started as `[]` and you loaded the old favorites afterwards, the first run would **overwrite the saved list with `[]`** before you ever read it. The rule: load **before** the effect can run, which is why the initial value of the signal is `loadFavorites()`.

`loadFavorites` is written defensively: stored text can be missing, broken or hold something else, so it uses `try/catch`, checks that the parsed value is an array of numbers, and keeps only ids that exist in the starter topics (so a stale id cannot make a future topic look starred; Day 19's trap).

### 9. When NOT to use effect
- **To copy one signal into another** (`effect(() => b.set(a() * 2))`): that is a `computed`. Effects that write signals create hidden chains that are hard to follow (check angular.dev for the current rules on writing signals in effects).
- **To react to a button press:** that is an event handler. The press is the cause; write the code there.
- **To calculate anything the page shows:** `computed`.
Rule of thumb: if the work stays **inside** the app, it is not an effect.

### 10. `document` and `localStorage` are browser things
They exist only in a browser, not on a server or in a unit test without a fake. That is fine for this app; later days that render on a server must protect code like this. Keep such lines inside effects and small helpers so they are easy to find.

---

## Part 2: HTML

### 11. The title element
Open `src/index.html`: inside `<head>` there is `<title>LearnBuddy</title>`. The browser shows that text on the tab and in the history. `document.title` reads and writes **the same element's text**, so the effect is a live edit of the page head from inside the app.

### 12. The `code` element
`<code>text</code>` marks text that is code or a literal value. Browsers show it in a monospace font; assistive software may announce it differently. Use it for values like the tab title in the debug line.

---

## Part 3: CSS you add

### 13. A debug line
```css
.debug { padding: 6px 10px; border: 1px dashed #d9e3e5; border-radius: 6px;
         font-size: 12px; color: #5b6b73; }
.debug code { font-family: Consolas, monospace; color: #10243a; }
```
A dashed border says "this is for the developer". It shows, on the page, the same text the effect writes to the tab, so you can compare the two without leaving the window.

---

## Part 4: Read the four effects piece by piece
1. **Log:** reads `selectedTitle()`. Reruns when the selected topic's title changes.
2. **Tab title:** reads `tabTitle()`, which reads `percentDone()`. Reruns when the percentage changes.
3. **Delayed log with cleanup:** reads `selectedTitle()`. Each rerun first cancels the old timer.
4. **Save:** reads `favoriteIds()`. Reruns whenever a star is toggled or a removal cleans the list.
Write beside each: *what outside thing does it touch?* If your answer is "nothing outside", it should be a computed.

---

---

## Part 5: One press, step by step

Press `Select next` once (topic 2 to topic 3). In order:
| Step | What happens | Who |
|---|---|---|
| 1 | the click calls `selectNext()` | your method |
| 2 | `selectedId.set(3)` | your method |
| 3 | the screen is checked: the ring moves, `selectedTitle()` is read and recalculated | Angular, templates |
| 4 | effects whose signals changed are queued | Angular |
| 5 | the log effect prints `Selected topic is now: Text from code` | effect 1 |
| 6 | the delayed-log effect first cancels its old timer (cleanup), then starts a new one | effect 3 |
| 7 | the tab-title effect is **not** run: `percentDone` did not change | nothing |
| 8 | the save effect is **not** run: `favoriteIds` did not change | nothing |
| 9 | one second later, if no further press came: `Settled on: Text from code` | the timer |
Steps 7 and 8 are the point: effects are selective because dependencies are exact.

### 14. Seeing the difference between computed and effect
Put `console.log('computing title')` inside `selectedTitle`'s formula (and remove it afterwards). You will see it print when the screen **reads** the value, even if no effect exists. Put a log inside an effect and it prints when the effect **runs**. One is about reading, the other about reacting; mixing them up is the commonest confusion with signals.

### 15. A word on safety
Reading `localStorage` can fail (blocked by the browser, full, or private mode), and what you read can be anything. Treat stored text the way you treat any outside input: **parse carefully, check the shape, fall back to a default.** The same habit will matter again when data arrives over HTTP (Day 44).

## Common problems
- **Terminal or console says `effect()` can only be used in an injection context.** It was called from a method; move it to the constructor.
- **Console shows the log twice at start.** Two effects log; or the effect read two signals that changed together. Count carefully.
- **Favorites vanish on reload.** The saved list was overwritten by the effect's first run with an empty list, or the load code failed silently.
- **Favorites are stored but stars are wrong.** Stored ids point at topics that no longer exist.
- **The tab title never changes.** The effect reads a plain value, not a signal.
- **Nothing is logged after `Reverse order`.** Correct: the selected title did not change.

## Recap
- `computed` makes values; `effect` does things outside the app.
- Create effects in constructors or field initializers.
- Dependencies are what the effect reads while it runs; it runs once at the start.
- `onCleanup` stops what the last run started.
- If the work stays inside the app, it is not an effect.

## Next
Open `requirements.md`.
