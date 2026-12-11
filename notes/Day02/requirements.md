# Day 02 Requirements

**Time:** 40 min core + 30 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 01 (all four exercises still there). Read `README.md`. The picture of the finished screen is `ui.svg`.

---

## Core: the app shell

**Must be true when you finish**
1. Left: a **dark teal** column exactly **220px** wide, as tall as the window, with the brand `❖ LearnBuddy` and four labels: Dashboard, My Learning, Calendar, My Diary.
2. Right: an **off-white** `#f4f7f6` area that fills the rest of the width.
3. Yesterday's landing content (title, tagline, list, button, link) is still there, now as a **rounded teal card** inside the right area, not the whole window.
4. The four labels are a real **list** inside a `nav`; the regions use `aside` and `main`.
5. No `style="..."`, no new component, no warnings.

**Rules:** one component (`App`). Day 01's exercises must survive: list, green button, link.

**Think first (paper, 3 min)**
- Draw the boxes and nest them. Which box is the flex container?
- Which box has a fixed width, which one stretches?
- What happens to the old `.landing` rules: delete, rename, or keep?

**Investigate (DevTools, 5 min)**
Open `index.html` in the editor and View Source in the browser. Why is `<app-root>` empty in one place and full in the other?

**Check**
- [ ] Sidebar dark teal, full height, labels visible
- [ ] Main area fills the rest at any window width
- [ ] Hero card has rounded corners and spacing all around
- [ ] You can trace: `<app-root>` -> `main.ts` -> `App` -> `app.html`

---

## Exercises (required, they stay)

### 1. Break the chain, three ways
**Goal:** a file `notes/chain.md` in your project with **3 rows**: what you changed, what you predicted, what happened, which file owns that link. Three different changes, each in a different file, when you finish the app runs normally.
**Think:** write each prediction **before** you save. Which of your three guesses was wrong, and what did that teach you?
<details><summary>Hints</summary>1: candidates are the placeholder name in index.html, the selector in app.ts, the file named in templateUrl. 2: watch both the terminal and the browser console. 3: an error in the terminal means the build failed; a blank page with no error means the link broke at runtime.</details>

### 2. Measure the gaps
**Goal:** distance from the sidebar's right edge to the hero card is **32px**, from the top of the window to the card **32px**, from the card to the bottom **32px** (at a tall window). Prove it with the DevTools Computed diagram, not by eye.
**Think:** which element owns that 32px: the hero (margin) or the main area (padding)? What goes wrong with the other choice when two boxes are stacked?
<details><summary>Hints</summary>1: select the main area and read the Computed diagram. 2: padding of the parent is not squashed by neighbours; margins of siblings can behave differently. 3: one declaration in the .main rule.</details>

### 3. Space the menu
**Goal:** four menu items, each **at least 40px tall** with its pale text centered vertically, and exactly **4px** between neighbours.
**Think:** list your three spacing tools and decide which one creates the 40px and which creates the 4px. Why can the same pixels not be both?
<details><summary>Hints</summary>1: height of the item comes from padding. 2: spacing between neighbours of one parent: gap needs a flex parent. 3: the ul can be display: flex with a direction that stacks.</details>

### 4. Narrow window
**Goal:** make the window about 500px wide. The sidebar must **still be 220px**, and the main area takes the rest, with the hero text wrapping instead of overflowing.
**Think:** **Predict first**: will the sidebar stay 220px at 500px? Then look. Which flex rule did you not know you were relying on?
<details><summary>Hints</summary>1: flex items shrink by default. 2: one property, one value, on the sidebar. 3: the main area may need a min-width rule only if text overflows.</details>

---

## Before Day 03
- [ ] All four exercises done and **still in your app**
- [ ] The screen matches `ui.svg`
- [ ] You can explain padding vs margin vs gap in one sentence each

Anything unticked comes with you and is done first on Day 03.
