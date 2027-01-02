# Day 23 Requirements

**Time:** 35 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 22 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: show the same data in a nicer way

**Must be true when you finish**
1. The date pill in the hero still reads `Tuesday, 8 December 2026`, but it now comes from a real date value, not from typed text. It sits inside the element meant for dates and carries a machine-readable date.
2. A new hero line reads `Last studied: Mon 7 Dec, 6:30 PM`, built from a date value (Monday 7 December 2026, 18:30).
3. `Name in capitals` is produced by a pipe, not by a string method call in the template.
4. The search line shows what was typed in **lower case**, while the box keeps exactly what was typed. `Reset` still clears both.
5. `Selected topic:` shows the title in Title Case (`Create The App`). The tab title and the console lines still use the original text.
6. Every pipe you use is available to the component. No warnings or errors. Still three components.

**Rules:** do not change stored data to change how it looks. No `toUpperCase()` or `toLowerCase()` in the template. No `style="..."`.

**Think first (paper, 3 min)**
- For each of the four texts (date, last studied, capitals, search line): which part is a fact and which is presentation?
- `new Date(2026, 11, 8)`: which month is it, and why?
- Where does a pipe need brackets around it?

**Investigate (DevTools, 4 min)**
Select the text of the `Angular` badge (made with CSS) and the capitals line (made with a pipe) and copy both into a notes file. Which is really in capitals? Open Elements: what is the exact text inside each element?

**Check**
- [ ] `Tuesday, 8 December 2026` and `Mon 7 Dec, 6:30 PM` are correct
- [ ] Type `AnGuLar`: the box shows `AnGuLar`, the line shows `angular`
- [ ] Complete a topic: the tab title is unchanged in style, the selected line is still Title Case

---

## Exercises (required, they stay)

### 1. A format lab
**Goal:** `notes/day23.md` holds a table of at least six format strings applied to `lastStudied` (include one with `mm` where `MM` was meant, `shortDate`, `EEE` versus `EEEE`, and the same date written with `yyyy` and with `YYYY`), each with your prediction and the real result. The screen keeps the format required above.
**Think:** which two letters differ only by case and mean different things? What would a reader of `07-30-2026` for 7 December think?
<details><summary>Hints</summary>1: temporarily show extra lines, then remove them. 2: case matters. 3: for the week-year, think of a date near 1 January.</details>

### 2. Display only
**Goal:** prove the pipe changes only the display: type mixed-case text, show that the box and the line differ, press `Reset` and show both are empty. In the notes say what `searchText` holds and name one thing you could no longer do if you had lowercased inside the input handler. Also decide in the notes **one** place where `titlecase` helps and one where it hurts.
**Think:** if the title of a topic were `Using the DOM`, what would Title Case do to it?
<details><summary>Hints</summary>1: the box shows the value you bind to it. 2: what does the original text allow that the changed text does not? 3: acronyms and small words.</details>

### 3. Break the imports
**Goal:** record in the notes two messages: the one when a pipe class is **missing** from `imports`, and the one when the pipe **name** in the template is misspelled. Say where each appeared (terminal, browser) and whether the page still ran. The app ends fixed.
**Think:** the build error names the pipe. Which of the two mistakes would be easier to find in a long template?
<details><summary>Hints</summary>1: change one thing at a time. 2: read the whole terminal message, not only the first line. 3: the file name and line are in the message.</details>

### 4. Missing and invalid dates
**Goal:** the notes record what the `date` pipe shows for **no value** (null), and what happens for text it cannot read (for example `'soon'`). The app shows `Last studied: not yet` when there is no value and never `Last studied:` followed by nothing.
**Think:** is "prints nothing" or "stops with an error" friendlier to the learner? What type should `lastStudied` have so that the compiler also helps?
<details><summary>Hints</summary>1: widen the type to allow a missing value. 2: an `@if` or a condition decides which text to show. 3: the invalid text error appears in the browser console while the rest of the page may stop updating; read it before you fix it.</details>

---

## Before Day 24
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain why a pipe is imported into the component and why it needs brackets inside `+`

Anything unticked comes with you and is done first on Day 24.
