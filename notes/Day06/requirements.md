# Day 06 Requirements

**Time:** 40 min core + 35 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 05. Read `README.md`. The picture is `ui.svg`.

---

## Core: My Learning cards

**Must be true when you finish**
1. Under the hero: a heading `My Learning` and **two cards** side by side: `Angular` and `TypeScript`.
2. Each card has: title, a progress **bar**, a line `N% complete`, and a `Continue` button.
3. The bars' fill and the percentages come from **two number properties** (Angular 40, TypeScript 100), nothing typed in the template.
4. A card at 100% has a **disabled** button; the other one is enabled.
5. Cards and bar use the colours of `ui.svg`; the page still has only `App` and `Sidebar`.

**Rules:** write the two cards out twice on purpose (no loop, no new component). No `style="..."`.

**Think first (paper, 3 min)**
- Which values change over time? Which are fixed?
- What is the **smallest** change to switch a button on or off from data?
- What should the bar do if the number is 130 or -5?

**Investigate (DevTools, 5 min)**
Select a disabled button in Elements: is there a `disabled` attribute? Change `angularProgress` in your file to 100 and compare.

**Check**
- [ ] Change `angularProgress` to 70: bar, text and (still enabled) button react
- [ ] Set it to 100: the button disables with no HTML edit
- [ ] No warnings

---

## Exercises (required, they stay)

### 1. The `disabled="false"` trap
**Goal:** `notes/day06.md` with proof (screenshot or DevTools line) that a button written with the plain attribute set to false is **still disabled**, while the bound version is not. The finished app only uses the bound version.
**Think:** why does an HTML attribute mean "true" just by being there? What does that say about when to use brackets?
<details><summary>Hints</summary>1: make a throwaway button to test. 2: look at it in the Elements tab. 3: compare it with `[disabled]`.</details>

### 2. 130 and -5
**Goal:** with `angularProgress = 130` the bar is exactly full and the text says `100% complete`; with `-5` the bar is empty and the text says `0% complete`. The raw number is never shown.
**Think:** where does the guard belong: the data, the template or a method? What happens to a button that depends on the raw number?
<details><summary>Hints</summary>1: the template cannot use `Math`. 2: a small method in the class. 3: use it everywhere the number is read (bar, text, button).</details>

### 3. The selected card
**Goal:** the card whose title equals `selectedTrack` has a 2px green border; change `selectedTrack` in the class and the green moves. **No card ever changes size** when the selection changes.
**Think:** what if `selectedTrack` is `'React'`: is "no card selected" acceptable? Where would you say it?
<details><summary>Hints</summary>1: a class bound to a comparison. 2: all cards need the same border width. 3: change only the border colour, not its width.</details>

### 4. Complete means complete
**Goal:** the TypeScript card says `Completed` instead of `Continue`, disabled. Set `angularProgress = 100` and Angular's card changes to match, with **one** edit.
**Think:** "complete" decides two things (label, disabled). Do you write the rule twice or once?
<details><summary>Hints</summary>1: a ternary inside the interpolation. 2: a second small method for the rule. 3: it can reuse the first method.</details>

---

## Before Day 07
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain `disabled="false"` vs `[disabled]="false"`

Anything unticked comes with you and is done first on Day 07.
