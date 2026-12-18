# Day 08 Requirements

**Time:** 45 min core + 40 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 07. Read `README.md`. The picture is `ui.svg`.

---

## Core: select, search, reset

**Must be true when you finish**
1. Clicking a track's **title row** selects that track: the green border, the badge in the hero and a line under the cards (`Selected: <track>`) all agree.
2. A search box under `My Learning`: while you type, a line shows `Searching for: <what you typed>`; when empty it says `Type to search`.
3. A `Reset` button next to the search box returns to the starting state: Angular selected, empty box **and** empty line.
4. Nothing from Days 02-07 is lost (cards, bars, states, icons, disabled buttons).
5. No warnings or errors.

**Rules:** no new components. No `style="..."`. Only the listed state changes.

**Think first (paper, 3 min)**
- Write the **facts** the screen shows (selected track, search text). How many places store each?
- Which things are derived (could be calculated from a fact)?
- After Reset, which things must change on screen?

**Investigate (DevTools, 5 min)**
Console: type `$0` after selecting a card title in Elements. Is it a button? Press `Tab` through the page: where does focus stop?

**Check**
- [ ] Click each title: border, badge and line always agree
- [ ] Type, then Reset: the box and the line both clear
- [ ] Keyboard: Tab to a title, press Enter

---

## Exercises (required, they stay)

### 1. Reset and the tile that lies
**Goal:** `notes/day08.md` with a description of a moment when the screen **disagreed with itself** (if you stored the same fact twice, make it happen on purpose), then a version where that is impossible.
**Think:** how many variables did you have for "which track is selected"? How many should there be?
<details><summary>Hints</summary>1: a message you set in two places. 2: derive instead of store. 3: a getter is read without brackets.</details>

### 2. The box obeys the data
**Goal:** after Reset the **text inside the box** is empty too. Prove it with typing, Reset, typing again.
**Think:** typing copies the box into the class. Who copies the class back into the box?
<details><summary>Hints</summary>1: you already know the one-way binding for values. 2: the property is called `value`. 3: it is the same property you wrote in `(input)`.</details>

### 3. Clicking the selected card again
**Goal:** a decision in `notes/day08.md` (two options with the consequence of each) and your app doing the chosen one. Clicking the already selected title must never leave the screen in an unplanned state.
**Think:** if clicking again deselects, what does the hero show? What does the line say?
<details><summary>Hints</summary>1: list what each option needs from the rest of the screen. 2: the simplest option needs no new code. 3: the other one needs a place to say "nothing".</details>

### 4. Keyboard first
**Goal:** without the mouse: Tab reaches each title, Enter and Space select it, and the focused title shows a visible focus ring. Test on both cards.
**Think:** your first version used `(click)` on a `div`. What exactly could a keyboard user not do?
<details><summary>Hints</summary>1: change the element, not the handler. 2: a button inside the heading. 3: do not remove the outline; restyle it only with the focus-visible pseudo-class.</details>

---

## Before Day 09
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain event -> method -> state -> view with the Reset button

Anything unticked comes with you and is done first on Day 09.
