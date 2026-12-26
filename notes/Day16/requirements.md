# Day 16 Requirements

**Time:** 45 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 15 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: real changes, kept safely

**Must be true when you finish**
1. Pressing `Start` on a topic changes its badge to `In progress`; pressing `Complete` changes it to `Done` and the row's buttons become a single `Review`. Each press still writes the `Last action` line.
2. Every row has a star toggle. Pressing it fills or empties the star; the line above the list reads `5 topics · N favorites` (singular when N is 1).
3. A `Sort by time` button orders the topics from shortest to longest; `Reverse order` still works on whatever order is showing.
4. `Restore list` returns the original five topics in the original order **with their original statuses**, whatever you did before.
5. Favorites and the selection follow the **topic** when the list is sorted or reversed.
6. Everything from Days 02-15 still works. No warnings or errors.

**Rules:** no new components. Never change an array or object in place. Favorites hold ids only.

**Think first (paper, 4 min)**
- For each button: does the new value depend on the old one (`update`) or not (`set`)?
- After `Complete`, which pieces of the screen change, and which single piece of data did?
- What exactly does a favorites list need to remember?

**Investigate (DevTools, 4 min)**
Select a star in Elements, press it, and watch the `aria-pressed` attribute. Is the attribute on the button or inside it?

**Check**
- [ ] Complete a topic, press Clear then Restore: its original status is back
- [ ] Star two topics, Sort: the stars stay with the topics
- [ ] Sort, Reverse, Restore: the order is the original

---

## Exercises (required, they stay)

### 1. Favorites without a second copy
**Goal:** the favorite toggle works as described, and `notes/day16.md` explains in two sentences why the favorites list holds ids and not topics. Demonstrate with one scenario: favorite a topic, then complete it.
**Think:** if the favorites list held whole topics, what would it show for the completed topic?
<details><summary>Hints</summary>1: a copy is a photograph. 2: completing creates a new object for the topic list only. 3: `includes` answers "is this id in the list?".</details>

### 2. The shallow copy trap
**Goal:** write a **wrong** version of `Complete` that changes the topic object in place, press it on topic 4, then press Clear and Restore. Record what the badge shows now and why. The app ends with the safe version.
**Think:** `restoreList` copies the array. Why is that not enough?
<details><summary>Hints</summary>1: the objects inside two arrays can be the same objects. 2: Day 10's spread copies one level. 3: build a new object instead of changing the old one.</details>

### 3. Sort without breaking things
**Goal:** `Sort by time` works, pressing it twice gives the same order, and `Restore` still returns the original order. In the notes: a two-column table of array methods that change the array in place and those that do not, with the method you used.
**Think:** what would happen to `STARTER_TOPICS` if you sorted the array inside the signal without copying it first? Which button would reveal the damage?
<details><summary>Hints</summary>1: sort changes the array it is called on. 2: Restore copies from the starter list. 3: the comparison function subtracts one number from the other.</details>

### 4. Position or identity, again
**Goal:** a table of what follows the topic and what follows the position after `Sort by time` (number chip, ring, star, tick, `First`/`Last`). The app behaves as the table says.
**Think:** which of the five pieces stores an **id** and which is calculated from a **position**?
<details><summary>Hints</summary>1: Day 11 chips are loop values. 2: ticks live in the row (Day 10). 3: ring and stars compare ids.</details>

---

## Before Day 17
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can say which `update` call in your app builds a new array and which builds a new object

Anything unticked comes with you and is done first on Day 17.
