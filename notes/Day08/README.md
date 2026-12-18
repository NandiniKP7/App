# Day 08: Reacting to the User (event binding)

![What we build today](ui.svg)

Until now the screen only **displayed** data. Today it **reacts**: click a track to select it, type in a search box, press Reset. This is the second half of every interface: *the user does something, the data changes, the screen follows*.

## What you will learn
**Angular:** `(click)`, `(input)`, `$event`, handler methods, `this.property`, the flow event -> method -> state -> view, a getter, binding `[value]`.
**HTML:** `button type="button"`, `input type="search"`, `aria-label`, why clickable things must be `button`.
**CSS:** styling a button that looks like text, `:focus-visible`, a toolbar row.

---

## Part 1: Events (Angular)

### 1. Round brackets listen
Square brackets send data **into** the element (Day 06). Round brackets listen to something **coming out** of the element:
```html
<button type="button" (click)="reset()">Reset</button>
```
When the button is clicked, Angular runs `reset()` from the component class. The name in the brackets is the browser event name: `click`, `input`, `keyup`, `focus`, `change`...

| Brackets | Direction | Example |
|---|---|---|
| `[x]="..."` | class -> element | `[disabled]="done"` |
| `(x)="..."` | element -> class | `(click)="reset()"` |

### 2. The handler is a method
```ts
reset(): void {
  this.selectedTrack = 'Angular';
  this.searchText = '';
}
```
`this` means "this component". `this.selectedTrack` is the same property the template reads as `selectedTrack` (the template implies `this`). In the class you must write `this.` always.

`void` says "returns nothing".

### 3. The loop that explains every UI
```
user clicks  ->  (click) calls a method  ->  the method changes a property  ->  Angular updates the screen
```
You never write "change this text". You change **state** (a property) and the screen follows because the template reads it. (Angular re-checks after events like clicks and typing.)

> QE comparison: you used to drive this loop from outside with `page.click()`. Now you write the other half.

### 4. `$event`
`$event` is the **event object** the browser gives you. For `(input)` on a text box it knows the box:
```html
<input (input)="onSearch($event)">
```
```ts
onSearch(event: Event): void {
  this.searchText = (event.target as HTMLInputElement).value;
}
```
`event.target` is the element that fired the event. TypeScript only knows it as a generic target, so you tell it "it is an input" with `as HTMLInputElement`; then `.value` is the typed text. (Template expressions cannot use `as`, which is why this lives in the class.)

### 5. Arguments
You can pass data to the handler: `(click)="selectTrack('Angular')"`. The text in quotes is a literal string argument.

### 6. `(input)` or `(keyup)`?
`input` fires whenever the value changes (typing, paste, drag, speech). `keyup` fires on key release, so it misses paste. Prefer `(input)` for text boxes. `(keyup.enter)` is a handy filter for "only the Enter key".

### 7. Two variables, one fact: the tile that lies
Suppose you keep both
```ts
selectedTrack = 'Angular';
message = 'Selected: Angular';
```
and `selectTrack()` updates both. Then `reset()` updates only one: the card says Angular, the message says TypeScript. The screen **lies**, because one fact is stored twice. Cure: store the fact **once** and *derive* the other:
```ts
get message(): string {
  return 'Selected: ' + this.selectedTrack;
}
```
A **getter** is a method that is read like a property: the template says `{{ message }}`, no brackets. Rule: **one source of truth**. If you can calculate it, do not store it.

### 8. The input shows what you typed, but does the class control it?
`(input)` copies the box's text **into** the class. The class does not send anything back, so `reset()` empties `searchText` but the box still shows the old text. Fix: bind it back with `[value]="searchText"` (Day 06). Now data flows both ways, with two separate bindings. (Day 09 shows a shorthand for this.)

---

## Part 2: HTML for clickable things

### 9. Use `button` for anything that is clicked
A `div` with `(click)` works with a mouse, but a keyboard user cannot reach it (it is not focusable), a screen reader does not announce it as clickable, and Enter/Space do nothing. A `<button>` gives focus, Enter, Space and the right announcement **for free**. Rule: *if it can be clicked, it is a button (or a link).*

Always write `type="button"` on a button that is not submitting a form.

### 10. A heading with a button inside
```html
<h3 class="card-head">
  <button type="button" class="select" (click)="selectTrack('Angular')">
    <img class="icon" [src]="angularIcon" alt="">
    <span>Angular</span>
  </button>
</h3>
```
The heading keeps its place in the page outline; the button inside is the clickable row.

### 11. Search box
```html
<input class="search" type="search" placeholder="Search topics"
       aria-label="Search topics" [value]="searchText" (input)="onSearch($event)">
```
`placeholder` is a hint, **not** a label: it disappears when you type. `aria-label` gives screen readers a permanent name.

---

## Part 3: CSS you add

### 12. A button that looks like plain content
```css
.card .select {
  display: flex; align-items: center; gap: 12px;
  width: 100%; padding: 0;
  background: none; border: none;
  font: inherit; color: inherit; text-align: left; cursor: pointer;
}
```
`background: none; border: none; padding: 0` strips the default button look; `font: inherit; color: inherit` makes it use the heading's font and colour. Do **not** remove the focus outline: it shows keyboard users where they are. If you restyle it, use `:focus-visible` (it appears for keyboard focus, not mouse clicks).

### 13. A toolbar
```css
.toolbar { display: flex; gap: 12px; margin-top: 12px; }
.search  { flex: 1; }
```
The input stretches, the Reset button keeps its size.

---

## Common problems
- **The click does nothing.** Typo in the method name, or you wrote `click` without brackets. Look at the browser console.
- **`$event` is `undefined` in the method.** You called `onSearch()` without passing `$event`.
- **Terminal: property `value` does not exist on type `EventTarget`.** You forgot the `as HTMLInputElement`.
- **Reset empties the line but not the box.** `[value]` is missing.
- **The message and the card disagree.** The fact is stored twice.
- **Tab skips the clickable card.** It is a `div`.

## Recap
- `(event)="method()"` listens; `[prop]` sends data in.
- Events change **state**; the template shows state.
- Store a fact once; derive the rest with a getter.
- Anything clickable is a `button`.

## Next
Open `requirements.md`.
