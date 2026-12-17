# Day 07: Images, States and Accessibility (more property binding)

![What we build today](ui.svg)

Yesterday brackets drove `disabled`, a width and a class. Today you use the same idea for **images** (`[src]`), **a whole class from data** (`[class]`) and **accessibility attributes** (`[attr.aria-valuenow]`). Each track card gets an icon, a status look and a progress bar that a screen reader can understand.

## What you will learn
**Angular:** `[src]`, `[class]`, `[attr.name]`; static files in `public/`; a method that returns a state name.
**HTML:** `img` and its `alt`; `role="progressbar"` with `aria-valuenow / valuemin / valuemax / label`.
**CSS:** aligning an icon and a title (`display: flex`, `align-items: center`), fixed-size images (`width`, `height`), styling by a state class.

---

## Part 1: Binding more things (Angular)

### 1. `[src]`: an image path from data
```html
<img [src]="angularIcon" alt="">
```
```ts
angularIcon = 'icons/track-a.svg';
```
Same rule as Day 06: brackets mean "expression from the class". Without brackets, `src="angularIcon"` would look for a file literally called `angularIcon`.

### 2. Where do the files live?
The `public/` folder (project root, next to `src/`) holds files that are **served as they are** (angular.dev, "Workspace and project file structure"). A file `public/icons/track-a.svg` is available at the address `icons/track-a.svg`. Today's two icons are in this folder of the course: `Day07/assets/track-a.svg` and `track-ts.svg`. Copy them into `learnbuddy/public/icons/` (create the `icons` folder).

Both icons are original, generic drawings (a circle with `A` and `TS`); they are not logos.

### 3. `[class]`: a whole class from data
Yesterday `[class.selected]="cond"` toggled **one** class. When a thing has **several** states and exactly one applies, bind the **name**:
```html
<div class="card" [class]="stateOf(angularProgress)">
```
```ts
stateOf(value: number): string {
  const v = this.clamp(value);
  if (v === 0) return 'not-started';
  if (v === 100) return 'complete';
  return 'in-progress';
}
```
The element gets `not-started`, `in-progress` or `complete` as a class, **in addition** to the static `card` class (Angular keeps the fixed classes). One rule in CSS per state replaces three separate toggles.

> QE comparison: a status string like this is easy to assert on, just like `data-state="complete"` would be.

### 4. `[attr.…]`: attributes with no property
Some HTML attributes (all the `aria-*` ones) have no matching DOM property, so you bind the **attribute**:
```html
[attr.aria-valuenow]="clamp(angularProgress)"
```
Rule: if `[name]` is rejected, try `[attr.name]`.

---

## Part 2: HTML for people and tools

### 5. `alt`: decide, do not paste
`alt` is the text a screen reader reads **instead of** the picture.
- **Meaningful** image (a chart, a photo that carries information): describe what matters.
- **Decorative** image (it repeats information next to it): `alt=""` (empty, but present) so it is skipped.

The icon sits right next to the word `Angular`, so a spoken "Angular icon" would be noise. Choose `alt=""`. Never leave the attribute out: tools then read the file name.

### 6. A progress bar for everyone
A picture of a bar says nothing to a screen reader. Add the meaning:
```html
<div class="bar" role="progressbar"
     aria-valuemin="0" aria-valuemax="100"
     [attr.aria-valuenow]="clamp(angularProgress)"
     aria-label="Angular progress">
```
- `role="progressbar"`: "this is a progress bar".
- `aria-valuemin/max/now`: the range and the current value.
- `aria-label`: the name read out. Open Chrome DevTools > Elements > Accessibility pane to see how the element is exposed.

(`div` + `role` is for learning here; the exact attribute set is documented on MDN under "ARIA: progressbar role".)

---

## Part 3: CSS you add

### 7. Icon and title on one line
```css
.card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.icon { width: 36px; height: 36px; }
```
`align-items: center` centres items on the **cross axis** (vertically, in a row). Set `width` and `height` on images: the layout then does not jump while they load.

### 8. State styling
```css
.card.in-progress .percent  { color: #15965f; }
.card.complete .percent     { color: #5b6b73; }
.card.not-started h3        { color: #5b6b73; }
```
Because the state is a class on the card, descendants are styled with a space: `.card.complete .percent`.

---

## Common problems
- **Broken image icon.** The path differs from the real file (case, folder, extension). Open DevTools > Network and look at the request.
- **Image shows but `[src]` warns.** Using `{{ }}` inside `src` also works, but brackets are the habit.
- **State class does nothing.** The method returns a name that your CSS does not have (`inprogress` vs `in-progress`).
- **Icon squashed.** Missing `width` and `height`, or a flex parent shrinking it.
- **Progress bar not announced.** `role` or `aria-valuenow` missing; check the Accessibility pane.

## Recap
- `[src]`, `[class]`, `[attr.x]`: brackets bind expressions to elements.
- Static files go in `public/`, referenced without a leading slash.
- `alt` is decided: meaningful text or empty.
- Progress bar = `role` + `aria-valuemin/max/now` + label.

## Next
Open `requirements.md`.
