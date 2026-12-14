# Day 03: Text from Code (string interpolation)

![What we build today](ui.svg)

Until now every word on screen was typed into `app.html`. Real apps show **data**: a name, a date, a count. Today the words move into the component's class (`app.ts`), and the template reads them with `{{ }}`. The screen looks almost the same as yesterday, with a few new details; what changes is **where the words live**.

## What you will learn
**Angular:** component properties; interpolation `{{ }}`; a literal vs a property; case sensitivity; simple expressions (maths, string methods) inside `{{ }}`.
**HTML:** `<span>` and `<strong>` (inline elements) vs `<div>` and `<p>` (block elements).
**CSS:** a pill / badge shape: `border-radius`, `padding`, `font-weight`, `letter-spacing`, `display: inline-block`.

---

## Part 1: Interpolation (Angular)

### 1. A property is a variable that belongs to the component
Open `app.ts`. The class `App` is empty. Anything you declare inside it becomes a **property**:
```ts
export class App {
  learnerName = 'Nandini';
}
```
`learnerName` is the property name; `'Nandini'` is its value (a string: text in quotes). TypeScript works out the type (`string`) from the value.

### 2. `{{ }}` shows a property in the template
In `app.html`:
```html
<p>Welcome back, {{ learnerName }}</p>
```
Angular replaces `{{ learnerName }}` with the property's value: `Welcome back, Nandini`. That is **string interpolation**. Change the value in `app.ts`, save, and the page changes. You did not touch the HTML.

> QE comparison: in a Playwright test you keep test data in a constant and use it in many places. Here the component class is the constant; the template reads it.

### 3. Literal vs property
Inside `{{ }}` the text is read as a **name**, not as words:
```html
{{ learnerName }}     <!-- shows: Nandini -->
{{ 'learnerName' }}   <!-- shows: learnerName  (quotes make it a literal string) -->
```
No quotes = "look up this property". Quotes = "this exact text".

### 4. Names are case-sensitive
`learnerName` and `learnername` are different names. If the template uses a name the class does not have, a new Angular project stops with a build error in the terminal (templates are type-checked). Read the error: it names the property and the class.

### 5. `{{ }}` takes expressions, not statements
You can put small calculations inside:
```html
{{ sessionsTotal - sessionsDone }}      <!-- subtraction -->
{{ learnerName.toUpperCase() }}         <!-- a string method: NANDINI -->
{{ learnerName.length }}                <!-- 7 -->
```
An **expression** produces a value. You cannot put **statements** (`let x = 1`, `if`, a function declaration) or `new Something()` there. The full list is on angular.dev (page "Expression syntax").

Rule of thumb: tiny display tweaks may live in the template; real decisions and anything reused belong in the class (you will do that on Day 08).

### 6. Several properties, one sentence
```html
<p>{{ sessionsDone }} of {{ sessionsTotal }} sessions done</p>
```
Text and `{{ }}` mix freely in the same element.

### 7. Why not just type the text?
- The title appears in two places (sidebar brand and hero). With a property you change it **once**.
- Later the values come from a server or from user input; the template stays the same.

### 8. Today's properties
```ts
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  todayLabel = 'Tuesday, 8 December 2026';
  selectedTrack = 'Angular';
  sessionsDone = 3;
  sessionsTotal = 76;
}
```
Strings are in quotes; numbers are not. `todayLabel` is plain text for now: working with real dates comes much later.

---

## Part 2: Inline vs block (HTML)

### 9. Two kinds of elements
- **Block** elements (`div`, `p`, `h1`, `ul`, `li`) start on a new line and take the full width.
- **Inline** elements (`span`, `strong`, `a`) sit **inside** a line of text, next to other text.

`<strong>` means "important text" (bold by default). `<span>` means nothing at all: it is a neutral wrapper you can style with a class.
```html
<p>Welcome back, <strong>{{ learnerName }}</strong></p>
<p>Selected track: <span class="badge">{{ selectedTrack }}</span></p>
```
Use `strong` when the text really is important; use `span` when you only need a styling hook.

---

## Part 3: A pill (CSS)

### 10. Anatomy of a pill
A pill is a small label with fully rounded ends.
```css
.pill {
  display: inline-block;
  background: #e3f5ed;
  color: #0e3441;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}
```
- `display: inline-block`: it sits in a line like text, but accepts padding and size like a box.
- `border-radius: 999px`: any value larger than half the height gives perfectly round ends.
- `letter-spacing: 1px` (used on the track badge) adds space between letters; `text-transform: uppercase` writes the text in capitals **only visually**, the data stays unchanged.

### 11. Plan of today's hero
```
div.hero
 ├─ span.pill           {{ todayLabel }}
 ├─ h1                  {{ title }}
 ├─ p                   {{ tagline }}
 ├─ p.welcome           Welcome back, <strong>{{ learnerName }}</strong>
 ├─ p.track             Selected track: <span class="badge">{{ selectedTrack }}</span>
 ├─ p.progress-line     {{ sessionsDone }} of {{ sessionsTotal }} sessions done
 ├─ ul (HTML, CSS, Angular), button, link  (unchanged)
```
The sidebar brand also shows `{{ title }}`.

---

## Common problems
- **The page shows `{{ title }}` as text.** The `{{ }}` is in a `.ts` file or inside an attribute without brackets; interpolation belongs in the **template text**.
- **Terminal error: property does not exist.** A typo or wrong case in the name.
- **The pill is a full-width bar.** `display: inline-block` missing (a `div` or `p` is block by default).
- **Number shows with quotes by mistake (`'3'`).** You typed quotes around a number in `app.ts`; the maths would then glue strings together.
- **Nothing changes after editing `app.ts`.** Save the file; check the terminal for an error.

## Recap
- Properties live in the class; `{{ name }}` shows them in the template.
- No quotes = property; quotes = literal text. Names are case-sensitive.
- `{{ }}` accepts simple expressions: maths, string methods.
- `span` and `strong` are inline; a pill needs `inline-block`, padding and a big `border-radius`.

## Next
Open `requirements.md`: the core hero plus four required exercises.
