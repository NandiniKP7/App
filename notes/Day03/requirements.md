# Day 03 Requirements

**Time:** 35 min core + 30 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 02 (shell + exercises). Read `README.md`. The finished screen is `ui.svg`.

---

## Core: the hero reads from the class

**Must be true when you finish**
1. The hero shows, top to bottom: a **date pill**, the title, the tagline, `Welcome back, <name>` (name in bold), `Selected track:` with the track in a green **badge**, and `3 of 76 sessions done`.
2. Every one of those values comes from a **property of `App`**, not from typed text.
3. The sidebar brand shows the same title property.
4. Day 02's shell, list, button and link are unchanged.
5. No warnings or errors; the screen looks like `ui.svg`.

**Rules:** one component. No `style="..."`. Numbers are numbers (no quotes).

**Think first (paper, 3 min)**
- List every piece of text on the hero. Which are **data** (can change) and which are **fixed words**?
- Which HTML element for "important" and which for "just a styling hook"?
- Why is `3 of 76` two properties and not one string?

**Investigate (DevTools, 5 min)**
Select the pill in Elements. Is it `inline`, `block` or `inline-block`? Remove `display` in the Styles pane: what happens?

**Check**
- [ ] Change `learnerName` in `app.ts`: the name changes in the hero (and nowhere else needs editing)
- [ ] Change `title`: it changes in **two** places
- [ ] Badge and pill look like pills

---

## Exercises (required, they stay)

### 1. Zero typed words
**Goal:** open `app.html` and find **no** data text left (title, tagline, name, date, track, counts). Rename the app to `LearnBuddy Pro` by editing **one** line.
**Think:** which words are data and which are fixed (`Welcome back,`, `of`, `sessions done`)? Where do you draw the line and why?
<details><summary>Hints</summary>1: search app.html for the old words. 2: the brand in the sidebar counts. 3: fixed labels stay in the template.</details>

### 2. Sessions left
**Goal:** a line `73 sessions left` under the progress line, calculated from the existing properties. When you change `sessionsDone`, **both** lines change.
**Think:** why not add a `sessionsLeft` property with `73` typed in? What goes wrong the first time `sessionsDone` changes?
<details><summary>Hints</summary>1: an expression is allowed inside the braces. 2: the operator is the ordinary minus. 3: no new property needed.</details>

### 3. Predict the typo
**Goal:** write a wrong name (for example one letter different) inside `{{ }}`. **Before you save**, write your prediction (page? terminal? console?). Then observe. Keep the app working at the end and put the result in `notes/day03.md` (2 lines).
**Think:** does a wrong name show an empty space, show the name itself, or stop the build? What does that tell you about Angular checking your templates?
<details><summary>Hints</summary>1: watch the terminal first. 2: read the error text: it names the class and the property. 3: case counts.</details>

### 4. A string method
**Goal:** a small line in the hero: `Name in capitals: NANDINI (7 letters)` built from `learnerName` only, with no new property.
**Think:** is this the kind of logic to keep in the template? Where would you move it if five places needed it?
<details><summary>Hints</summary>1: strings have built-in methods. 2: one for capitals, one value for the number of characters. 3: both go inside braces in one sentence.</details>

---

## Before Day 04
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain `{{ title }}` vs `{{ 'title' }}`

Anything unticked comes with you and is done first on Day 04.
