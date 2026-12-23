# Day 13: Inputs With Rules (types, defaults, required, alias, transform)

![What we build today](ui.svg)

Yesterday's card accepted two values and trusted the parent completely. Today the card starts **setting rules** for what it will accept: "a name is required", "if the status is missing assume to do", "messy text is cleaned on the way in". It also learns two more facts about each topic, how long it takes and how hard it is. This is the difference between a component that merely works and one that is safe to reuse.

## What you will learn
**Angular:** `input<Type>()`, a default value, `input.required<T>()`, `alias`, `transform`, `numberAttribute`, who owns an input.
**HTML:** stacking two `span` elements in a column, small supporting text.
**CSS:** `flex-direction: column`, a muted second line, colour contrast.

---

## Part 1: Inputs in depth (Angular)

### 1. Type of an input
Yesterday the type was worked out from the default: `input('')` is "text". You can say it directly:
```ts
status = input<string>('todo');
```
Without a default the value may be missing, and TypeScript knows it:
```ts
note = input<string>();      // type: string | undefined
```
`string | undefined` ("a string, or nothing") forces every use to deal with "nothing". A default removes the question.

### 2. Default value or required: a decision
| Kind | Written | If the parent says nothing |
|---|---|---|
| Optional with default | `status = input('todo')` | the default is used, the app builds |
| Required | `name = input.required<string>()` | the app **does not build** |
Ask: "is there a sensible value when nobody says anything?" A status of `todo` is sensible. A topic **name** is not: an empty row is a bug, not a default. Required inputs move the failure from "a blank row nobody notices" to "an error in the terminal before anything ships".

> QE comparison: a required input is a mandatory field validated at compile time, the cheapest place to catch a defect.

Required inputs have no default to infer the type from, so you write it: `input.required<string>()`.

### 3. Transform: clean it on the way in
A **transform** is a small function that receives whatever the parent gave and returns what the card stores:
```ts
function normaliseStatus(value: string): string {
  return value.trim().toLowerCase();
}

status = input('todo', { transform: normaliseStatus });
```
Now `' DONE '` arrives as `'done'` and the badge logic never sees the mess. Rules for a good transform: **small, pure** (same input gives same output, touches nothing else), no calls to services.

### 4. Built-in transforms for attributes
HTML attributes written in a template are always **text**: `minutes="45"` is the string `"45"`, not the number 45. Angular ships two ready-made transforms for this:
```ts
minutes = input(0, { transform: numberAttribute });
```
`numberAttribute` turns text into a number (text that is not a number becomes `NaN`: check angular.dev for the fallback option). `booleanAttribute` does the same for flags. When the parent uses a bracket binding with a real number (`[minutes]="topic.minutes"`), the transform simply passes it through.

### 5. Alias: a different public name
```ts
difficulty = input('Easy', { alias: 'level' });
```
The parent writes `[level]="topic.level"`; inside the card the signal is called `difficulty`. Two names for one thing. Use sparingly: the legitimate reason is to keep the **public** name stable while the private name changes. Having to remember two names is the cost.

### 6. Whose value is it?
The parent owns the topic. The card receives a **view** of it. The transform changes what the card keeps, never the parent's data: the array in `App` still says `' DONE '` if that is what you put there. A child that "fixes" data silently can hide a data problem from the people who should repair it.

---

## Part 2: HTML for two lines of text

### 7. Title and detail
```html
<span class="topic-main">
  <span class="topic-title">{{ name() }}</span>
  <span class="meta">{{ minutes() > 0 ? minutes() + ' min' : 'No estimate' }} · {{ difficulty() }}</span>
</span>
```
A wrapper holds two spans. Spans are inline, so you stack them with CSS (next section), not with `<br>`. The `·` is a plain character you already used in the tagline.

### 8. Fine print
HTML has `<small>` for side comments and fine print. A styled `span` is fine here; what matters is that the extra line is **text**, not part of an image, so search, screen readers and Ctrl+F all find it.

---

## Part 3: CSS you add

### 9. A column inside a row
```css
.topic-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.meta { font-size: 12px; color: #5b6b73; }
```
`flex-direction: column` stacks children top to bottom; `gap` now means vertical space. The wrapper takes `flex: 1` so badge and button stay on the right (the job `.topic-title` did before).

### 10. Contrast
Small grey text must still be readable. `#5b6b73` on white is comfortable; the browser DevTools colour picker shows a **contrast ratio** with a pass mark. Check it on the tinted stripe too (Day 11). Small text needs a higher ratio than large text.

---

## Part 4: Read the card piece by piece
```ts
export class TopicCard {
  name = input.required<string>();
  status = input('todo', { transform: normaliseStatus });
  minutes = input(0, { transform: numberAttribute });
  difficulty = input('Easy', { alias: 'level' });
}
```
1. `name`: required, no default; the parent must bind it.
2. `status`: optional, default `'todo'`; text is trimmed and lower-cased first.
3. `minutes`: optional, default 0 minutes; text such as `"45"` becomes 45.
4. `difficulty`: optional, default `'Easy'`; the parent knows it as `level`.

The parent now writes four bindings:
```html
<app-topic-card [name]="topic.title" [status]="topic.status" [minutes]="topic.minutes" [level]="topic.level" />
```
The `Topic` interface from Day 10 gained two fields (`minutes: number`, `level: string`) so each topic can supply them.

---

## Part 5: A test table for one card

A component with rules is easiest to understand as a table of **inputs and expected outputs**, exactly like your test data sheets:

| `name` | `status` | `minutes` | `level` | Expected row |
|---|---|---|---|---|
| `Property binding` | `todo` | `60` | `Medium` | title, `60 min · Medium`, To do, Start |
| `Create the app` | `done` | `30` | `Easy` | title, `30 min · Easy`, Done, no Start |
| `Create the app` | `' DONE '` | `30` | `Easy` | same as the line above (transform) |
| `Anything` | (missing) | (missing) | (missing) | `No estimate · Easy`, To do, Start |
| (missing) | any | any | any | **the build fails** |
| `Anything` | `blocked` | `0` | `Hard` | `No estimate · Hard`, Unknown, Start |

Fill in the last column for your own screen before you read it. Every row is a state you can check by hand in the browser today, and a unit test later (Days 62-64). Notice that the "build fails" row is a **test that runs for free every time you save**.

### 12. Why not check inside the template instead?
You could write `@if (name()) { ... }` and hide the card when the name is empty. That hides the symptom: the topic quietly disappears and nobody knows why. A required input makes the author of the **parent** fix the mistake at the place where it was made.

## Common problems
- **Terminal: required input `name` ... must be specified.** A card is used without `[name]`. That is the rule working.
- **`level` does nothing, or the build complains.** You bound `[difficulty]`; the public name is the alias `level`.
- **The badge says Unknown for `'Done'`.** The transform is missing, or the comparison text differs in case.
- **`45 min` appears as `NaN min` or `No estimate`.** The text was not a number; decide what the card should show (exercise 4).
- **Meta line crowds the title.** `gap` or `flex-direction: column` is missing.

## Recap
- Choose per input: required (no sensible default) or optional (with default).
- `transform` cleans values on arrival; `numberAttribute` turns attribute text into a number.
- `alias` gives an input a different public name: use rarely.
- The parent owns the data; the card keeps its own tidy copy.

## Next
Open `requirements.md`.
