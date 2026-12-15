# Day 05 Requirements

**Time:** 35 min core + 35 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 04. Read `README.md`. The picture is `ui.svg`.

---

## Core: the Sidebar owns its data

**Must be true when you finish**
1. The brand in the sidebar comes from a property of `Sidebar` (no typed brand text in `sidebar.html`).
2. A footer at the very bottom of the sidebar: `Signed in as Nandini` (the name in bold), from a `Sidebar` property.
3. `Dashboard` looks **active**: lighter background, a 4px pale bar on the left.
4. Switching the active item between Dashboard and another **never moves any text**, not even 1px.
5. Hover still works on every item, including the active one.
6. Still only two components. No warnings.

**Rules:** no `style="..."`. The `App` properties stay exactly as they are.

**Think first (paper, 3 min)**
- Which component needs the learner's name: just the sidebar, just the hero, or both? Who should own it?
- The sidebar is a column. Which direction does a "push to the bottom" go, and with which tool?

**Investigate (DevTools, 5 min)**
Select an element in the sidebar and an element in the hero. Compare their attributes. What do you see that differs?

**Check**
- [ ] Footer stays at the bottom when the window is tall or short
- [ ] Active item bar visible, hover visible on all four items
- [ ] You can read the property of each text from the right class

---

## Exercises (required, they stay)

### 1. The scope puzzle
**Goal:** `notes/day05.md` with the result of using `sessionsDone` inside `sidebar.html` (the exact message), plus one sentence: "a template can only see ...". The app has **no** such leftover.
**Think:** **Predict** before saving: error, empty text, or `3`? Why would Angular be strict here?
<details><summary>Hints</summary>1: read the terminal first. 2: the error names the class where the property is missing. 3: look at which class `sidebar.html` belongs to.</details>

### 2. The encapsulation puzzle
**Goal:** `notes/day05.md` answers, with a DevTools proof, to three experiments: (a) a rule with the class `active` and a loud colour added to `app.css`, (b) the same rule added to `styles.css`, (c) the same in `sidebar.css`. Which elements change each time? The finished app contains none of these test rules.
**Think:** predict each of the three results **before** you try. Which one surprised you?
<details><summary>Hints</summary>1: private vs global. 2: look for the generated attributes on elements in the Elements tab. 3: a parent's CSS cannot reach into a child component.</details>

### 3. Who owns the name? (a decision, not a fix)
**Goal:** `notes/day05.md` with three options for the learner's name (A: two copies, B: only `App`, C: `App` owns it and hands it down), the **cost of each** in one line, and your choice for now. The app keeps its two copies today.
**Think:** what breaks the day someone changes the name in one place only?
<details><summary>Hints</summary>1: count the places the name is typed. 2: option C needs a way to pass data into a child. 3: that mechanism comes in a later topic; your note is the reason to learn it.</details>

### 4. No jumping text
**Goal:** the text of `Calendar` does not move by a single pixel when you give it the class `active` in DevTools (and when you remove it again).
**Think:** why does adding a border shift text, and why does a **transparent** border on every item fix it without extra tricks?
<details><summary>Hints</summary>1: the border is part of the box. 2: every item needs the same box. 3: the left padding compensates the border width.</details>

---

## Before Day 06
- [ ] All four exercises done and **still in your app** (with the notes)
- [ ] Screen matches `ui.svg`
- [ ] You can say why `.active` in `app.css` did not change the sidebar

Anything unticked comes with you and is done first on Day 06.
