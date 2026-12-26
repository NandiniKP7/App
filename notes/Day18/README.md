# Day 18: Inputs Are Signals (computing inside the card)

![What we build today](ui.svg)

Since Day 12 you have written `name()` with round brackets and been told "an input is a small signal". Today that sentence pays off. Because an input **is** a signal, the card can build new values **from** its inputs with `computed`, and the answers stay correct when the parent changes the input. You will also give the card a piece of state of its own, a `Details` toggle, and learn how that differs from an input.

## What you will learn
**Angular:** inputs as read-only signals, `computed` from inputs, a local `signal` inside a component, input signal versus writable signal versus computed, why a plain field copy of an input goes wrong.
**HTML:** a disclosure button with `aria-expanded`; the built-in `details` element as an alternative.
**CSS:** `flex-wrap: wrap`, `flex-basis: 100%` to start a new line inside a flex row.

---

## Part 1: Three kinds of signal (Angular)

### 1. Inputs are signals
```ts
minutes = input(0, { transform: numberAttribute });
```
`minutes` has type `InputSignal`. Like every signal it is **read** with `()`. Unlike `signal(...)` it has **no `set`**: only the parent can change it. The parent changes it by binding, and everything in the card that read `minutes()` is refreshed.

### 2. The three kinds side by side
| Kind | Created with | Who can change it | Typical use |
|---|---|---|---|
| Input signal | `input()` | the **parent**, by binding | data handed down |
| Writable signal | `signal()` | **this component**, with `set`/`update` | the component's own state |
| Computed | `computed()` | nobody; recalculated from what it reads | anything worked out from the other two |
Rule of thumb: ask "who owns this fact?" Parent: input. This component: `signal`. Nobody, it is an answer: `computed`.

### 3. Computing from inputs
```ts
meta = computed(() => {
  const label = this.minutes() > 0 ? this.minutes() + ' min' : 'No estimate';
  return label + ' · ' + this.difficulty();
});
```
The template line shrinks to `{{ meta() }}`. The formula moves from HTML into TypeScript, where it can be read, named and tested. If the parent changes `minutes`, `meta` recomputes by itself.

### 4. Why not just copy an input into a field?
```ts
// WRONG: a snapshot
badgeText = this.status() === 'done' ? 'Done' : 'Not done';
```
Two things go wrong. First, a field initializer runs when the card object is **created**, before the parent has handed over any input, so `status()` still holds its default (`'todo'`). Second, the field is calculated **once** and never again. Reading a **required** input there is worse: it has no value yet at all, and Angular reports an error that the required input is unavailable. Inputs may only be read where Angular is watching: templates, `computed`, and (Day 20) `effect`. Exercise 3 makes you see this.

### 5. Local state: `expanded`
```ts
expanded = signal(false);

toggleDetails(): void {
  this.expanded.update((open) => !open);
}
```
`expanded` is **not** an input: the parent does not know and does not care whether the learner opened one card's details. It belongs to the card. `update((open) => !open)` flips a true/false value; it needs the old value, so it is `update` (Day 16).

### 6. How long does local state live?
For as long as that card object lives. The card is tracked by `topic.id` (Day 10), so:
- `Reverse order` and `Sort by time` **move** the card: its details stay open.
- `Clear list` throws the cards away; `Restore list` builds new ones: all closed.
If you had written `track $index`, the object at each **position** would stay, and a different topic would move into it: the open panel would stay at the position and show another topic's text. This is the checkbox puzzle of Day 10 again, with a signal in place of a tick.

### 7. Replacing a `@switch` with a lookup
Yesterday's badge used `@switch`. Today the same decision is a lookup table plus two computed values:
```ts
const STATUS_LABELS: Record<string, string> = {
  done: 'Done', 'in-progress': 'In progress', todo: 'To do', unknown: 'Unknown',
};
statusKey   = computed(() => (Object.hasOwn(STATUS_LABELS, this.status()) ? this.status() : 'unknown'));
statusLabel = computed(() => STATUS_LABELS[this.statusKey()]);
statusClass = computed(() => 'status-' + this.statusKey());
```
`Record<string, string>` means "an object whose keys and values are text". `Object.hasOwn(obj, key)` answers whether the key is one of the object's own entries; anything else becomes `'unknown'`, so the page still never breaks (Day 10's `@default`). The template is one line: `<span class="status" [class]="statusClass()">{{ statusLabel() }}</span>`. Which version is better is a judgment (exercise 4).

### 8. Chains of computed
`statusLabel` reads `statusKey`, which reads `status`. Change the status and the chain refreshes in order. Nothing in the template knows about the chain.

---

## Part 2: HTML for a show/hide button

### 9. A disclosure button
```html
<button type="button" class="details-toggle" [attr.aria-expanded]="expanded()"
        [attr.aria-label]="(expanded() ? 'Hide details of ' : 'Show details of ') + name()"
        (click)="toggleDetails()">{{ expanded() ? 'Hide' : 'Details' }}</button>
@if (expanded()) {
  <p class="details">{{ detail() }}</p>
}
```
`aria-expanded="true"` or `"false"` tells assistive software whether the thing the button controls is open. `@if` really **removes** the paragraph when closed, so a closed panel cannot be read or tabbed into by accident.

### 10. The native version
HTML already has `<details><summary>Title</summary>Hidden text</details>`: a built-in show/hide with keyboard support and no script at all. It is the right choice when the styling is simple. We use a button because the toggle sits inside a flex row with other buttons and we want to practise a local signal. Knowing the native element exists is part of the skill.

---

## Part 3: CSS you add

### 11. Starting a new line inside a flex row
```css
:host { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; flex: 1; }
.details { flex-basis: 100%; margin: 0; padding-left: 28px; }
```
Normally a flex row never wraps. With `flex-wrap: wrap`, items that do not fit move to the next line. `flex-basis: 100%` says "my starting width is the whole row", so the details paragraph always claims a line of its own, **below** the card's other parts, and only exists while open.

### 12. A link-looking button
`.details-toggle` has no background or border, dark text and an underline: it looks like a link but behaves like a button, which is correct because it **does something on this page** rather than going somewhere.

---

## Part 4: Read the card class piece by piece
```ts
topicId = input.required<number>();       // from the parent
name = input.required<string>();           // from the parent
status = input('todo', { transform: normaliseStatus });   // from the parent
expanded = signal(false);                  // owned by the card
meta = computed(...);                      // answer from minutes and difficulty
statusLabel = computed(...);               // answer from status
```
1. Every line above is a signal; the template reads all of them with `()`.
2. The first group has no `set`. The card cannot say "I am done".
3. `expanded` has `set`/`update`: only the card changes it.
4. The computed lines have no way to be changed at all.
Sort your own card's members into these three groups on paper before you continue.

---

---

## Part 5: A prediction table for one card

Fill in the right-hand column on paper before you test it in the browser.

| `minutes` | `level` | `status` | `meta()` | `statusLabel()` | `statusClass()` |
|---|---|---|---|---|---|
| `45` | `Medium` | `in-progress` | `45 min · Medium` | `In progress` | `status-in-progress` |
| `0` | `Easy` | `todo` | ? | ? | ? |
| `30` | `Hard` | `' DONE '` | ? | ? | ? |
| `60` | `Easy` | `blocked` | ? | ? | ? |
| `-5` | `Easy` | (missing) | ? | ? | ? |

Answers for the four question rows: `No estimate · Easy`, `To do`, `status-todo`; then `30 min · Hard`, `Done`, `status-done` (the transform cleaned the text before the lookup); then `60 min · Easy`, `Unknown`, `status-unknown`; then `No estimate · Easy`, `To do`, `status-todo` (a missing status takes the default). Every row is a state of one component, and the table is the beginning of a unit test.

### 13. Where the three signals sit in time
1. The parent creates the card; the card object exists, inputs hold their defaults.
2. Angular fills the inputs; any `computed` that read them is now stale.
3. The template reads `meta()`; the formula runs with the real values.
4. The learner presses `Details`: `expanded` changes; only what read `expanded()` is refreshed.
5. The parent changes `status`: only `statusKey` and its readers run; `meta` does not.
Read the five steps again and decide which of them a field initializer could possibly see.

## Common problems
- **The badge always says `To do` or `Not done`.** A field copy of an input; use `computed`.
- **Terminal: property `set` does not exist on type `InputSignal`.** Inputs are read-only for the card.
- **The details panel stays open after Reverse in the wrong place.** The list is tracked by position, not by `topic.id`.
- **All details open when you press one.** The state was put in the parent, or in a shared variable, instead of one signal per card.
- **Details text appears beside the title instead of below.** `flex-wrap: wrap` or `flex-basis: 100%` is missing.
- **Badge colours are lost for `In progress`.** The class name must be `status-in-progress`, matching the key.

## Recap
- Input signal: parent changes it. `signal()`: this component changes it. `computed()`: nobody; it is an answer.
- Build derived text with `computed` from inputs, never with a field copy.
- Local state lives and dies with the component object, so `track` matters.
- Know the native `details` element.

## Next
Open `requirements.md`.
