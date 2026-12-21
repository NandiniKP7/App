# Day 11 Requirements

**Time:** 40 min core + 40 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 10 (including its four exercises). Read `README.md`. The picture is `ui.svg`.

---

## Core: numbered, striped, labelled rows

**Must be true when you finish**
1. Each topic row starts with a round number chip showing its **position** (1 to 5, top to bottom).
2. Alternate rows are tinted, using a class driven by an Angular loop value (not `:nth-child`).
3. The first row carries the label `First`, the last row carries `Last`; no other row has a label.
4. Hovering a chip shows a tooltip such as `Topic 3 of 5`.
5. Clear, Restore, Reverse and the checkboxes from Day 10 still work; ticks still travel with their topic.
6. Nothing from Days 02-10 is lost. No warnings or errors.

**Rules:** no new components. No `style="..."`. Do not store the numbers anywhere: they come from the loop.

**Think first (paper, 3 min)**
- Which of the six loop values does each requirement need?
- Which rows will be tinted: 1, 3, 5 or 2, 4? Write your prediction before you look.
- After Reverse, should the chip on the topic "Property binding" still say 5?

**Investigate (DevTools, 5 min)**
Select one chip in Elements. Which element is it? In the Styles pane, which of your two classes sets the background of its row, and which rule wins when a row has both?

**Check**
- [ ] Prediction written, then compared with the screen
- [ ] Reverse: numbers still read 1 to 5 downwards
- [ ] Clear: no chips, no labels, the Day 10 message appears

---

## Exercises (required, they stay)

### 1. Position or identity?
**Goal:** `notes/day11.md` records what the chips show after Reverse, with one sentence on which question they answer ("how far down" or "which topic"). The app ends with chips that mean **position**.
**Think:** if the chip meant identity, what would you have to read instead, and what would a user conclude when the chips come out as 5, 4, 3, 2, 1?
<details><summary>Hints</summary>1: Press Reverse and read the chips. 2: One loop value is zero-based, the other lives on the item. 3: Neither is wrong, but the screen must say only one of them.</details>

### 2. One topic only
**Goal:** with exactly one topic in the list the row shows a single sensible label (`Only topic`), never two. Afterwards the original five are back and the labels are `First` and `Last` again.
**Think:** a row can be first and last at the same time. What does your template do with that, and why does the order of your branches matter?
<details><summary>Hints</summary>1: Make the data one item long for a minute. 2: Two independent conditions can both be true. 3: Put the combined case first in a chain.</details>

### 3. The total, inside and outside
**Goal:** a line above the list reads `5 topics`, `1 topic` or `0 topics` (correct grammar), and every chip tooltip says `Topic n of N`. In the notes: what happens when you try the loop's total **outside** the block, and what you used instead.
**Think:** why can the tooltip use one source for N while the line above cannot?
<details><summary>Hints</summary>1: Read the error message slowly. 2: The class already holds the whole array. 3: A condition with a question mark and a colon picks the word.</details>

### 4. What does "first" mean?
**Goal:** `notes/day11.md` answers: after Reverse, the first row is a **finished** topic. Would a label `Start here` on it be true? Write what you would need to know to label the right row, and keep the neutral wording in the app.
**Think:** `First` describes a place in the list. `Start here` describes a meaning. Which loop values can see meaning?
<details><summary>Hints</summary>1: Press Reverse and read the first row's badge. 2: The loop values know position only. 3: Meaning needs the topic's status, and finding "the first unfinished one" is a calculation over the whole list (later days).</details>

---

## Before Day 12
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can say which loop value is zero-based and why the first row is `$even`

Anything unticked comes with you and is done first on Day 12.
