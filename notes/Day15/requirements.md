# Day 15 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 14 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: a selected topic

**Must be true when you finish**
1. Topic 1 is selected when the page opens: its row has a green ring and the line above the list reads `Selected topic: <title>`.
2. A `Select next` button moves the selection down one row; after the last row it returns to the first.
3. The selected row is also marked for assistive software (not only by colour), and exactly one row is marked.
4. Which topic is selected is stored in **one** signal; the ring, the marking and the line all follow it.
5. Everything from Days 02-14 still works. No warnings or errors.

**Rules:** no new components. The selection lives in `App`. Do not store the selected title anywhere.

**Think first (paper, 3 min)**
- How many places hold the fact "which topic is selected"? How many places display it?
- What are the possible values of that fact (list them)?
- What should `Select next` do when nothing is selected?

**Investigate (DevTools, 5 min)**
Press `Select next` with Elements open. Which attribute appears and disappears? On which element?

**Check**
- [ ] Press the button seven times: the sequence is right and wraps
- [ ] Reverse, then Select next: the selection follows the topic order on screen
- [ ] Exactly one `li` has the marking at any time

---

## Exercises (required, they stay)

### 1. Forget the brackets
**Goal:** `notes/day15.md` records, for each of two experiments, what you **predicted** and what happened: (a) show the signal in the template without brackets, (b) compare a topic's id with the signal without brackets. The app ends correct.
**Think:** a box and its content look similar in code. What does each experiment reveal about the difference?
<details><summary>Hints</summary>1: read the text on screen and the terminal. 2: one of them may build and silently never match. 3: round brackets open the box.</details>

### 2. From property to signal
**Goal:** the learner's selected **track** (Angular or TypeScript) becomes a signal too, and every behaviour from Day 08 still works, including Reset. In the notes: how many places had to change, and how many did the compiler show you?
**Think:** which change would you have missed without the terminal?
<details><summary>Hints</summary>1: reading in the hero, reading in two class bindings, writing in two methods. 2: a missed read may print text instead of the track. 3: a missed write is refused by the compiler.</details>

### 3. Selection states
**Goal:** a table in the notes of at least five states: start, after the last row, after Clear list, after Restore list, after Reverse. For each: which topic is selected, what the line says, whether `Select next` is enabled. The app does what the table says.
**Think:** after Reverse, does the selection stay with the **topic** or with the **row position**? Why does that follow from storing an id?
<details><summary>Hints</summary>1: an id identifies a topic, not a place. 2: after Clear nothing exists to select. 3: pressing a button that has nothing to do should be impossible, not an error.</details>

### 4. Which fields deserve to be signals?
**Goal:** in the notes list every field of `App` and mark each: signal now, signal later, or stays plain, with a reason. Your app has exactly the signals you decided for today.
**Think:** what would you gain by converting a constant like the title? What would you lose?
<details><summary>Hints</summary>1: values that change and are shown are candidates. 2: lists and form values are also changing state. 3: a value that never changes needs no announcement.</details>

---

## Before Day 16
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can say how to read, how to write, and why `=` is wrong for a signal

Anything unticked comes with you and is done first on Day 16.
