# Day 07: Pictures, Status Looks and Screen Readers

## What you build today
Each track card from Day 06 gets three upgrades:
1. a small **icon** next to the title
2. a **status look** (not started, in progress, complete)
3. a progress bar that a **screen reader** can understand

## Why today matters
Yesterday brackets controlled a button, a width and one class. Today you use the **same idea** for three more things. Nothing new in principle, only new targets.

| Yesterday | Today |
|---|---|
| `[disabled]` | `[src]` (which picture) |
| `[class.selected]` (one class on or off) | `[class]` (pick the whole class by name) |
| `[style.width.%]` | `[attr.aria-valuenow]` (extra info for tools) |

---

## Words you need (read this first)

| Word | Meaning |
|---|---|
| **Screen reader** | Software that reads a page aloud for people who can't see it. |
| **Accessibility** | Making a page usable for everyone, including people who use a screen reader. |
| **ARIA** | Extra attributes (they start with `aria-`) that tell tools what something is. |
| **Role** | A label for what an element is, like `role="progressbar"`. |
| **State** | Which situation something is in, like `not-started`, `in-progress` or `complete`. |
| **Static file** | A file the browser gets as it is, like an image. |

---

# Part 1: Angular

## 1. `[src]`: choose the picture from data
**Why?** Later the picture could depend on the data. Today it is the first step: the path lives in the class, not in the HTML.

```ts
angularIcon = 'icons/track-a.svg';
```
```html
<img [src]="angularIcon" alt="">
```

- With brackets, Angular reads `angularIcon` as a name from your class and uses its value, the path.
- Without brackets, `src="angularIcon"` would look for a file literally called `angularIcon`, and the picture breaks.

## 2. Where do the picture files live?
Put them in the `public/` folder, at the project root next to `src/`. Files in `public/` are handed to the browser as they are.

```
learnbuddy/
  public/
    icons/
      track-a.svg     <- this file
```

The file `public/icons/track-a.svg` is reached with the path `icons/track-a.svg`. Write it **without** a leading slash, and the capital letters and extension must match exactly.

The two icons are in the course folder under `Day07/assets/`: `track-a.svg` and `track-ts.svg`. Copy them into `public/icons/`.

## 3. `[class]`: choose the status by name
**Why?** A card can be in one of three states, and exactly one is true at a time:
- 0% means `not-started`
- 1% to 99% means `in-progress`
- 100% means `complete`

With Day 06's tool you would need three separate `[class.x]` lines. Instead, a method returns the state's **name**, and the whole name becomes the class.

```ts
stateOf(value: number): string {
  if (value === 0) return 'not-started';
  if (value === 100) return 'complete';
  return 'in-progress';
}
```
```html
<div class="card" [class]="stateOf(angularProgress)">
```

- The card gets `not-started`, `in-progress` or `complete`.
- `class="card"` stays too. Angular keeps the fixed classes.
- In CSS you write one rule per state.

## 4. `[attr.…]`: attributes with no property
**Why?** The `aria-` attributes only exist in HTML. They have no matching property to bind to. So you bind the **attribute** instead, by writing `attr.` first.

```html
[attr.aria-valuenow]="angularProgress"
```

Rule: if `[name]` is rejected, try `[attr.name]`.

---

# Part 2: HTML for everyone

## 5. `alt`: decide what the picture says
`alt` is the text a screen reader reads **instead of** the picture.

| Type of picture | What you write |
|---|---|
| Carries information (a chart, a photo that matters) | text that describes what matters |
| Decoration (repeats what is next to it) | `alt=""` (empty, but present) |

Your icon sits next to the word `Angular`, so saying "Angular icon" aloud would be noise. Use `alt=""`. **Never leave `alt` out.** Without it, tools read out the file name.

## 6. A progress bar for everyone
A screen reader can't see a green bar. You describe it with attributes:

```html
<div class="bar" role="progressbar"
     aria-valuemin="0" aria-valuemax="100"
     [attr.aria-valuenow]="angularProgress"
     aria-label="Angular progress">
```

| Attribute | What it tells the tool |
|---|---|
| `role="progressbar"` | this is a progress bar |
| `aria-valuemin` and `aria-valuemax` | the range, 0 to 100 |
| `aria-valuenow` | the current value (changes, so it needs brackets) |
| `aria-label` | the name read out loud |

Only `aria-valuenow` changes with the data, so it's the only one with brackets. To see how a tool understands your bar, open DevTools, then **Elements**, then the **Accessibility** pane.

---

# Part 3: CSS

## 7. Icon and title on one line
```css
.card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.icon { width: 36px; height: 36px; }
```
- `display: flex` puts the icon and the title in a row.
- `align-items: center` lines them up vertically in the middle.
- Always set `width` and `height` on an image, so the page doesn't jump while the image loads.

## 8. Style by state
The state is a class on the card, so you style the parts inside it with a **space**:

```css
.card.complete .percent    { color: #5b6b73; }
.card.in-progress .percent { color: #15965f; }
```
`.card.complete` has no space (a card that also has `complete`). `.percent` after the space means "a part inside it".

---

# One complete example: a plant care card

This is **not** your cards. Read it, then build yours in the same pattern.

`public/icons/leaf.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="#15965f"/><path d="M10 26 Q10 10 26 10 Q26 26 10 26Z" fill="#e3f5ed"/></svg>
```

`app.ts`
```ts
export class App {
  leafIcon = 'icons/leaf.svg';
  waterLevel = 40;

  // returns the name of the state
  plantState(value: number): string {
    if (value === 0) return 'dry';
    if (value === 100) return 'full';
    return 'ok';
  }
}
```

`app.html`
```html
<div class="plant" [class]="plantState(waterLevel)">
  <div class="plant-head">
    <img class="leaf" [src]="leafIcon" alt="">
    <h3>Fern</h3>
  </div>
  <div class="gauge" role="progressbar"
       aria-valuemin="0" aria-valuemax="100"
       [attr.aria-valuenow]="waterLevel"
       aria-label="Fern water level">
    <div class="level" [style.width.%]="waterLevel"></div>
  </div>
  <p class="amount">{{ waterLevel }}% watered</p>
</div>
```

`app.css`
```css
.plant { background: white; border: 2px solid #d9e3e5; border-radius: 12px; padding: 20px; }
.plant-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.leaf { width: 36px; height: 36px; }
.gauge { height: 10px; background: #e3f5ed; border-radius: 999px; overflow: hidden; }
.level { height: 100%; background: #15965f; }
.plant.dry .amount { color: #b44; }
.plant.ok .amount { color: #15965f; }
.plant.full .amount { color: #5b6b73; }
```

**What each part does**

| Line | Purpose |
|---|---|
| `[src]="leafIcon"` | gets the picture path from the class |
| `alt=""` | the leaf is decoration, so the screen reader skips it |
| `[class]="plantState(waterLevel)"` | the card gets `dry`, `ok` or `full` as a class |
| `role="progressbar"` and the `aria-` lines | tell a screen reader what the gauge is |
| `[attr.aria-valuenow]` | the only `aria-` value that changes with the data |
| `.plant.dry .amount` | styles the text inside a card that has the `dry` class |

**Try it**
- `waterLevel = 40`: the text is green (state `ok`).
- `waterLevel = 0`: the text turns red (state `dry`).
- `waterLevel = 100`: the text turns grey (state `full`).
- Open **Elements** and look at the card's classes change.

---

## Build your cards in small steps
1. Copy the two icons into `public/icons/`. Open the picture's address in the browser: it must show.
2. In `app.ts`, add the two icon paths (strings).
3. In `app.html`, add the `img` with `[src]` and `alt=""` to each card, and a head row holding the icon and the title.
4. Add the state method in `app.ts`, then `[class]` on each card.
5. Add `role`, the `aria-` lines and `[attr.aria-valuenow]` to each bar.
6. CSS: the head row, the icon size, and one rule per state.

Look at the screen after each step.

## Common problems
- **The icon is broken.** The path doesn't match the real file (capital letters, folder or extension). Open DevTools, then **Network**, and look at the request.
- **The state class does nothing.** The name your method returns doesn't match the name in your CSS (`inprogress` vs `in-progress`).
- **The icon is squashed.** `width` and `height` are missing.
- **The bar isn't announced.** `role` or `aria-valuenow` is missing. Check the Accessibility pane.

## Recap
- `[src]`, `[class]` and `[attr.x]` use the same bracket idea as Day 06.
- Pictures live in `public/` and are written without a leading slash.
- `alt` is decided: describing text, or empty for decoration.
- A progress bar for everyone is `role` plus the three value attributes plus a label.

## Next
Open `requirements.md`.
