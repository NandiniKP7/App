# Day 04 Requirements

**Time:** 40 min core + 30 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 03. Read `README.md`. The picture is `ui.svg` (orange outline = the new component).

---

## Core: extract the Sidebar

**Must be true when you finish**
1. A component `Sidebar` (selector `app-sidebar`) shows the **whole** sidebar: brand and four menu labels.
2. The screen looks **identical** to Day 03 when the mouse is away: same colours, widths, heights, spacing.
3. `App` no longer contains the `aside` markup, and `app.css` has **none** of the sidebar's rules.
4. Moving the mouse over a menu label changes its background and shows the hand cursor.
5. The pill, title and tagline sit together inside a `header`.
6. No warnings, no errors, still **only two** components.

**Rules:** do not change any value of any rule while moving it. Only the file it lives in may change.

**Think first (paper, 3 min)**
- Which parts of the Day 03 files are "sidebar" and which are "shell"?
- The brand uses `{{ title }}`. Will the sidebar be able to read it? Predict.
- What is the parent of the new component's `aside`, and what does that do to its height?

**Investigate (DevTools, 5 min)**
Find `<app-sidebar>` in Elements. What is its `display`? Which element is the flex item of `.shell`?

**Check**
- [ ] Before/after screenshots look identical (same window size)
- [ ] `app.css` has no `.sidebar` or `.brand` rule
- [ ] Hover works, cursor is a hand

---

## Exercises (required, they stay)

### 1. Zero visual change
**Goal:** after the split, the dark column is exactly as tall as before at any window height, and no pixel moved. Prove it with two screenshots (before/after) in `notes/`.
**Think:** if the column stops halfway, which element is too short, and who owns it: `App`, `Sidebar` or the browser?
<details><summary>Hints</summary>1: unknown tags are inline by default. 2: the component's own tag has a special selector. 3: one rule, two declarations, in the sidebar's CSS file.</details>

### 2. Forget the import
**Goal:** a file `notes/day04.md` with the exact error text you got when `Sidebar` was missing from `imports`, the line of code that fixed it, and what each of the two edits (the import line, the `imports` entry) is for. The app works at the end.
**Think:** why does Angular require two edits instead of finding the component itself?
<details><summary>Hints</summary>1: remove the entry from imports but keep the import line, read the terminal. 2: then do the reverse. 3: the message names the component's selector and the setting to check.</details>

### 3. What moves, what stays
**Goal:** in `notes/day04.md` a table of every piece of the old `App` (markup, each CSS rule, each property) with the column **Moved / Stayed** and **why**. `app.ts` still has all seven properties.
**Think:** which rule was hardest to place? What rule would you apply next time you are unsure?
<details><summary>Hints</summary>1: ask "does anything outside the sidebar use it?" 2: rules about the page layout belong to the parent. 3: `title` is still used by the hero.</details>

### 4. Make buttons feel clickable
**Goal:** the `Start learning` button gets a darker green on hover and the hand cursor, **in `app.css`**, not in the sidebar.
**Think:** why is it wrong to put this rule in `sidebar.css` even if it would visually work? (Try it.)
<details><summary>Hints</summary>1: private styles: the button is not in the sidebar's template. 2: darker means a smaller lightness in the colour. 3: same pseudo-class as the menu.</details>

---

## Before Day 05
- [ ] All four exercises done and **still in your app**
- [ ] Screen identical to Day 03 plus the hover effects
- [ ] You can say, without looking, what `selector`, `imports` and `templateUrl` do

Anything unticked comes with you and is done first on Day 05.
