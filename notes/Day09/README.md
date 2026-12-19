# Day 09: Forms that Talk Both Ways (two-way binding)

![What we build today](ui.svg)

On Day 08 a text box needed **two** bindings: `(input)` to copy typing into the class and `[value]` to copy the class back. Reading and writing the same value is so common that Angular has one shorthand for it. Today you meet it, with a real form: "How much time do you have today?".

## What you will learn
**Angular:** `[(ngModel)]`, `FormsModule` in `imports`, initial values, **draft vs saved** state, the number-vs-string trap.
**HTML:** `fieldset`, `legend`, `label`, `input type="radio"` and the `name` attribute.
**CSS:** option "pills" as selectable boxes, `cursor`, disabled state reuse.

---

## Part 1: Two-way binding (Angular)

### 1. The banana in a box
```html
<input [(ngModel)]="searchText">
```
`[( )]` is nicknamed *banana in a box*. It is the **two bindings in one**:
```html
<input [ngModel]="searchText" (ngModelChange)="searchText = $event">
```
Property -> element (square brackets) **and** element -> property (round brackets). Whenever one side changes, the other follows.

> QE comparison: it is `fill()` and `inputValue()` fused: what you type lands in the class, and what the class says lands in the box.

### 2. `ngModel` needs `FormsModule`
`ngModel` is not built into every template. It lives in `FormsModule`. Same rule as Day 04: a template can only use what is in its component's `imports`:
```ts
import { FormsModule } from '@angular/forms';

@Component({
  ...
  imports: [Sidebar, FormsModule],
})
```
If you forget it, the template fails with an error that `ngModel` is not a known property of the element. (The exact wording is in your terminal; copy it in the notes.)

### 3. Radio buttons
Radio buttons are a group: choosing one unchooses the others.
```html
<label class="option">
  <input type="radio" name="minutes" [value]="15" [(ngModel)]="draftMinutes">
  15 min
</label>
```
- `name="minutes"`: all radios with the same name belong to one group.
- `[value]="15"`: what this radio stands for.
- `[(ngModel)]="draftMinutes"`: the property that holds the chosen value. When this radio is chosen, `draftMinutes` becomes 15; when `draftMinutes` becomes 15, this radio is checked.

### 4. The number-vs-string trap
```html
<input type="radio" value="30"   ...>   <!-- value is the TEXT "30" -->
<input type="radio" [value]="30" ...>   <!-- value is the NUMBER 30 -->
```
Without brackets, `value="30"` is a string. Then `draftMinutes` becomes `'30'` (text), and `draftMinutes === savedMinutes` (`'30' === 30`) is **false** even though they look the same. Brackets make it a real number. Check with `{{ typeof draftMinutes }}`: `typeof` is supported in templates.

### 5. Draft vs saved
Two-way binding changes the property **immediately**. That is wonderful for a search box and wrong for a form you want to confirm. Solution: two properties.
```ts
draftMinutes = 30;   // what the radios show right now
savedMinutes = 30;   // the plan the learner confirmed
```
The radios are bound to the **draft**. A `Save` button copies draft to saved:
```ts
savePlan(): void {
  this.savedMinutes = this.draftMinutes;
}
```
The plan line shows the **saved** value. Choosing a radio never changes the plan until Save.

### 6. A getter for the sentence
```ts
get planText(): string {
  return this.savedMinutes === 0
    ? 'Rest day. No study today.'
    : this.savedMinutes + ' minutes';
}
```
Derived text, stored nowhere (Day 08 rule). The template says `Today's plan: {{ planText }}`.

### 7. Disabling Save when nothing changed
`[disabled]="draftMinutes === savedMinutes"` (Day 06). Two numbers equal -> nothing to save.

---

## Part 2: HTML for forms

### 8. `fieldset` and `legend`
A group of related controls gets a `fieldset`; its `legend` is the group's question. Screen readers read the legend before each option:
```html
<fieldset class="options">
  <legend>How much time do you have today?</legend>
  ...radios...
</fieldset>
```

### 9. `label`
A `label` containing the input (or linked with `for`/`id`) makes the **text clickable**: clicking "15 min" chooses the radio. Never use a bare `<span>` next to a radio.

---

## Part 3: CSS for option boxes

### 10. Selectable boxes
```css
.options { display: flex; gap: 12px; border: none; padding: 0; margin: 0; }
.option  { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border: 2px solid #d9e3e5; border-radius: 8px; cursor: pointer; }
.option.checked { border-color: #15965f; background: #e3f5ed; }
```
`fieldset` has a default border and padding: reset them. The `checked` class is bound the way you learned: `[class.checked]="draftMinutes === 15"`.

---

## Common problems
- **Terminal: `ngModel` is not a known property.** `FormsModule` is missing from `imports`.
- **Nothing is selected at the start.** `draftMinutes` has a value no radio stands for (or it is a string).
- **Save is never disabled.** Types differ: `'30'` vs `30`.
- **The plan changes when I click a radio.** The plan line is bound to the draft.
- **Two radios checked / none checked.** The `name` values differ.

## Recap
- `[(ngModel)]` = `[ngModel]` + `(ngModelChange)`; needs `FormsModule`.
- `[value]="30"` is a number; `value="30"` is text.
- Draft vs saved: bind inputs to the draft, copy on Save.
- `fieldset`/`legend`/`label` make forms understandable.

## Next
Open `requirements.md`.
