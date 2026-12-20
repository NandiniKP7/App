# Day 10 Requirements

**Time:** 45 min core + 40 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 09. Read `README.md`. The picture is `ui.svg`.

---

## Core: the Topics list

**Must be true when you finish**
1. At the bottom of the page: a `Topics` section listing **five** topics from an array (not typed in the HTML).
2. Each row: the title, a **status badge** (Done / In progress / To do), and a `Start` button **only** if the topic is not done.
3. A `Clear list` button empties the list; a `Restore list` button brings the original five back, any number of times.
4. When the list is empty the page says so in a friendly sentence instead of showing blank space.
5. A topic with an unexpected status still renders (neutral badge `Unknown`).
6. Everything from Days 02-09 still works.

**Rules:** no new components. The shape of a topic is declared once with an `interface` at the top of `app.ts`. No `style="..."`.

**Think first (paper, 3 min)**
- Which **fields** does a topic need? Which one must never repeat?
- Which of today's needs is "repeat", which is "show or hide", which is "pick one of several"?
- What does the page look like when there are zero topics?

**Investigate (DevTools, 5 min)**
Press Clear list and look at the Elements panel: where did the `li`s go? Is the `Start` button of a done topic hidden or absent?

**Check**
- [ ] Clear, Restore, Clear, Restore: always the same five
- [ ] Done topics have no Start
- [ ] Empty state visible after Clear

---

## Exercises (required, they stay)

### 1. The checkbox puzzle (why `track` exists)
**Goal:** every row has a labelled checkbox and the section has a `Reverse order` button. `notes/day10.md` records: tick topic 1, press Reverse: **which topic is ticked** with `track topic.id` and with `track $index`? The app ends with the correct version.
**Think:** predict before you try. What is Angular's definition of "the same row" in each version?
<details><summary>Hints</summary>1: a copy of the array, reversed, assigned back. 2: ticks live in the DOM, not in your data. 3: compare identity by position and identity by id.</details>

### 2. The unknown status
**Goal:** put `'blocked'` into one topic: the row appears with a neutral badge, nothing breaks. In the notes: what happens to that row if the default case is missing?
**Think:** who would add the new status in real life, and what do you want the page to do the moment they do?
<details><summary>Hints</summary>1: one of the switch cases is not a "case". 2: try removing it for a minute and look at the row. 3: the badge must still have text.</details>

### 3. A helpful empty state
**Goal:** after Clear list, the message explains **what happened** and **what to do**; `Clear list` is disabled when there is nothing to clear.
**Think:** an empty list can mean "nothing yet", "all removed", or "failed to load". Which one is this, and how should the sentence differ?
<details><summary>Hints</summary>1: `.length` works in the template. 2: you bound `disabled` on Day 06. 3: put the sentence inside the `@empty` block.</details>

### 4. Every state of this screen
**Goal:** in `notes/day10.md` a table of **at least six** states of the Topics section (what the data is, what the rows show, which buttons are enabled). Include at least: full list, one done only, all done, empty, unknown status, reversed.
**Think:** which state did your code **not** plan for? What would you test first on this screen?
<details><summary>Hints</summary>1: use the data, not the clicks, as the starting point. 2: "all done" has no Start buttons at all. 3: pick one state and describe what a test would assert.</details>

---

## Before Day 11
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can say what `track` is for without looking

Anything unticked comes with you and is done first on Day 11.
