# Day 23: Showing Data Nicely (pipes, part 1)

![What we build today](ui.svg)

Up to now the screen showed values exactly as they are stored. That works for `45` and `Nandini`, but not for a date: a JavaScript `Date` printed with `{{ }}` becomes a long machine-style sentence with a time zone. And sometimes you want the **same** value shown in a different way (`NANDINI`, `angular`) without changing the value itself. Angular's tool for this is the **pipe**: a small formatter you attach to a value inside the template. Today you meet the built-in text and date pipes.

## What you will learn
**Angular:** pipe syntax `value | pipe:argument`, `uppercase`, `lowercase`, `titlecase`, `date` with format strings, arguments, how a pipe interacts with other operators (parentheses), importing a pipe into a standalone component, display versus data.
**HTML:** the `time` element and its machine-readable `datetime` attribute.
**CSS:** `text-transform` compared with a pipe (nothing new to write).

---

## Part 1: Pipes (Angular)

### 1. Display is not data
A **fact** is what the app stores (`learnerName = 'Nandini'`). A **presentation** is how one screen shows it (`NANDINI`). If you change the fact to change the look, every other place that uses the fact changes too. A **pipe** changes the presentation only: the property keeps its value, the screen shows the formatted text.
```html
<p>Name in capitals: {{ learnerName | uppercase }}</p>
```
Read the `|` (the "pipe" character, usually Shift + backslash) as "and then run it through". `learnerName` is still `Nandini` everywhere else.

### 2. The syntax
```
{{ value | pipeName }}
{{ value | pipeName:argument1:argument2 }}
```
- The pipe name is a plain word, written after `|`.
- Arguments follow, each after a colon. Text arguments are quoted: `date:'EEEE'`.
- A pipe can be used anywhere an expression is allowed: in `{{ }}`, in `[property]="..."`, in `@if (...)`. Not in `(event)="..."`.

### 3. Three text pipes
| Pipe | Input | Output |
|---|---|---|
| `uppercase` | `Nandini` | `NANDINI` |
| `lowercase` | `Angular` | `angular` |
| `titlecase` | `create the app` | `Create The App` |
`titlecase` capitalizes the first letter of **every** word, including words that would normally stay small (`The`, `Of`). It is a quick convenience, not a style guide; exercise 2 asks where it helps and where it hurts.
If the value is `null` or `undefined`, these pipes give `null` and the screen shows nothing at all. They never crash.

### 4. The `date` pipe
`Date` values come from JavaScript:
```ts
today = new Date(2026, 11, 8);                 // year, MONTH (starting at 0), day
lastStudied = new Date(2026, 11, 7, 18, 30);   // ...then hour, minute
```
**Trap:** months in JavaScript start at **0**. `11` means December, `0` means January. `new Date(2026, 12, 1)` quietly becomes 1 January 2027.
The pipe turns a date into text using a **format string** made of letter codes:
| Code | Meaning | Example |
|---|---|---|
| `y` | year | `2026` |
| `M` / `MM` / `MMM` / `MMMM` | month | `12` / `12` / `Dec` / `December` |
| `d` / `dd` | day of the month | `8` / `08` |
| `EEE` / `EEEE` | weekday | `Tue` / `Tuesday` |
| `h` / `hh` | hour 1-12 | `6` / `06` |
| `H` / `HH` | hour 0-23 | `18` |
| `m` / `mm` | minutes | `30` |
| `a` | AM or PM | `PM` |
Letters are **case-sensitive**: `M` is the month, `m` is the minutes. `'dd-mm-yyyy'` prints the **minutes** where you wanted the month, and nothing complains.
Words you want printed as they are (such as `at`) must be wrapped in single quotes **inside** the format string. Because the whole format is already a quoted text in the template, that gets awkward quickly, so keep formats to the codes above.
There are also **named formats**: `date:'shortDate'` (`12/8/26`), `'mediumDate'` (`Dec 8, 2026`, the default when you give no format), `'fullDate'` (`Tuesday, December 8, 2026`), `'shortTime'` (`6:30 PM`). They follow the page's **locale**; the default is US English. Another language needs extra setup (check angular.dev, "Setting your app locale"). The pipe also uses the **browser's time zone** unless you pass one.
**Another trap:** `YYYY` (capital) is the ISO *week-numbering* year. It is the same as `yyyy` for most of the year and different around 1 January. Use lowercase `yyyy`.
`date` accepts a `Date`, a number of milliseconds, or an ISO text such as `'2026-12-08'`. Anything it cannot read throws an error (exercise 4).

### 5. Pipes and other operators: use parentheses
A pipe has the **lowest precedence** of everything in an expression. That is why
```html
{{ 'Searching for: ' + searchText | lowercase }}
```
would lowercase the **whole joined text**, including `Searching for:`, because `+` runs first. When you want only a part, add brackets:
```html
{{ searchText === '' ? 'Type to search' : 'Searching for: ' + (searchText | lowercase) }}
```
Rule: if a pipe sits inside a bigger expression (`? :`, `+`, `&&`), put it in brackets.

### 6. Pipes are imported, not global
Day 4's rule again: a standalone component sees only what it imports. A pipe is a class, and the component lists it:
```ts
import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  imports: [Sidebar, FormsModule, TopicCard, DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe],
  ...
})
```
Class names and pipe names differ by a small rule: `uppercase` is written `UpperCasePipe` in `imports`. Forget the import and the build fails with a message that no pipe was found by that name (error `NG8004`; wording may vary by version). The same message appears if you misspell the pipe name.

### 7. What a pipe does to the data
Nothing. Prove it to yourself: type `AnGuLar` in the search box. The box keeps `AnGuLar` (it is bound to `searchText`), the line below shows `angular`. If you had lowercased the text inside `onSearch` instead, the original would be lost forever.

### 8. Where pipes are the wrong tool
A pipe works **inside the template**. If TypeScript needs the formatted text too (for the tab title, for a log line), the pipe cannot help you; that is a job for a method or a `computed`. Tomorrow's lesson compares the three.

---

## Part 2: HTML for a date

### 9. `time` with `datetime`
```html
<time [attr.datetime]="today | date:'yyyy-MM-dd'">{{ today | date:'EEEE, d MMMM y' }}</time>
```
The `time` element says "this text is a date or a time". Its `datetime` attribute holds the **machine-readable** form (`2026-12-08`), whatever the visible text looks like. Search engines, reader tools and tests can use it. Notice that **the pipe is used twice**, once for people, once for machines, each with its own format, and the date itself is stored once.
`[attr.datetime]` sets the attribute itself, the same `[attr.name]` form you used for `aria-*` on Day 7.

---

## Part 3: CSS

### 10. `text-transform` versus a pipe
The `.badge` has had `text-transform: uppercase` since Day 3. It looks capitalized but the page text is still `Angular`.
| | Pipe `uppercase` | CSS `text-transform: uppercase` |
|---|---|---|
| Text in the page | `NANDINI` | `Nandini` |
| Selecting and copying | `NANDINI` | usually the transformed look (browsers differ) |
| Needed in other places by code | no | no |
| Good for | content that must **be** uppercase | a visual style on a heading or badge |
> QE comparison: a test that reads the element's `textContent` sees `Nandini` with the CSS version and `NANDINI` with the pipe version. Playwright's `toHaveText` reads `textContent` unless you ask for `useInnerText` (check the Playwright docs). Decide which one your tests should rely on.

---

## Part 4: Read the feature piece by piece
1. In `app.ts`: `today` and `lastStudied` are real `Date` values; `todayLabel` is gone.
2. The four pipe classes are listed in the component's `imports`.
3. The pill: `time` with `[attr.datetime]` from one pipe and text from another.
4. `Last studied: Mon 7 Dec, 6:30 PM` from `date:'EEE d MMM, h:mm a'`.
5. `learnerName | uppercase` replaced `learnerName.toUpperCase()`.
6. The search line applies `lowercase` to the typed text only (note the brackets).
7. `Selected topic:` shows `selectedTitle() | titlecase`.
Find: which of these four values would still be original text if you copied it from the console log or the tab title?

---

## Part 5: What to double-check
| Check | Why |
|---|---|
| month number in `new Date(...)` | zero-based |
| `M` or `m` | month or minutes |
| `yyyy` not `YYYY` | week year trap |
| pipe inside `+` or `? :` | needs brackets |
| the import list | the pipe class must be there |
| the value may be missing | the pipe prints nothing; decide what the screen should say |

## Common problems
- **Terminal: no pipe found with name 'date' (NG8004).** The pipe class is not in `imports`, or the name is misspelled.
- **The date shows the wrong month.** The zero-based month in `new Date(...)`.
- **A time shows `30` where a month should be.** `m` (minutes) used instead of `M`.
- **The whole sentence is lowercase.** The pipe was not put in brackets.
- **`Last studied:` followed by nothing.** The value is missing; show a sentence instead.
- **The page crashes with a message about an invalid pipe argument.** The `date` pipe was given text it cannot turn into a date.

## Recap
- A pipe formats a value for display and leaves the value alone.
- Syntax: `value | name:arg`; use brackets when it sits inside a bigger expression.
- `date` uses case-sensitive format letters and local time; JavaScript months start at 0.
- Standalone components must import every pipe they use.

## Next
Open `requirements.md`.
