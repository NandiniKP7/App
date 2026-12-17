# Day 07 Requirements

**Time:** 40 min core + 35 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 06. Copy `Day07/assets/*.svg` into `learnbuddy/public/icons/`. Read `README.md`. The picture is `ui.svg`.

---

## Core: icons, states and an understandable bar

**Must be true when you finish**
1. Each card shows an icon to the left of its title; the icon's path comes from a **property**.
2. Each card carries one of three **state** names (not-started, in-progress, complete) decided by the progress number.
3. Each progress bar exposes itself as a progress bar with its current value and a name.
4. Percent text colours follow the state (see the picture).
5. Everything from Day 06 still works (disabled button, selected card, clamp).

**Rules:** do not add components. Icons are used only through the `public/` folder.

**Think first (paper, 3 min)**
- Which values are paths, which are numbers, which are names?
- How many classes can a card have at one time from the state binding?
- What would a blind user hear for the icon and for the bar today?

**Investigate (DevTools, 5 min)**
In Elements > Accessibility, select the bar. What does it say before and after your change?

**Check**
- [ ] Set `angularProgress` to 0, 40, 100: the state class on the card changes each time
- [ ] The Accessibility pane reports a progress bar with a value
- [ ] No warnings

---

## Exercises (required, they stay)

### 1. Break the path
**Goal:** `notes/day07.md` with the exact request line from the Network tab for a **wrong** icon path (what status and type came back?) and how you identified the typo. The app ends with correct paths.
**Think:** a missing file may not look like an error everywhere. What should you check besides the status number?
<details><summary>Hints</summary>1: filter the Network tab by Img. 2: compare the request address with the folder in `public/`. 3: look at the Type column and the response preview.</details>

### 2. What does the icon say?
**Goal:** a decision for **each** icon: `alt` text or empty, with a one-line reason in `notes/day07.md`. The app contains your decision on both icons.
**Think:** would the same decision hold if the icon were alone, with no title next to it?
<details><summary>Hints</summary>1: ask what a screen reader would add that the title does not. 2: empty is allowed, absent is not. 3: a lone icon would need real text.</details>

### 3. The bar speaks
**Goal:** both bars expose role, min, max, current value and a name that includes the track. At 130 the value reported is 100.
**Think:** which of those attributes change over time and which are fixed?
<details><summary>Hints</summary>1: the changing one needs the attribute form of binding. 2: reuse the method from Day 06. 3: the name can be fixed text.</details>

### 4. One rule for three states
**Goal:** with the progress at 0, 40 and 100, the card shows three different looks using **one** `[class]` binding per card and **no** per-state toggles.
**Think:** what does your method return if the number is 130, and is that what you want?
<details><summary>Hints</summary>1: return a word, not a boolean. 2: the same method works for both cards. 3: style the words in CSS.</details>

---

## Before Day 08
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain `[src]` vs `src`, and `[class]` vs `[class.x]`

Anything unticked comes with you and is done first on Day 08.
