# Day 17 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 16 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: tiles that follow the list

**Must be true when you finish**
1. At the top of the Topics section sit four tiles: `Completed`, `In progress`, `Not started` (each a count) and `Done` (a percentage with a small bar).
2. With the starter data they read 3, 1, 1 and 60%.
3. Pressing `Start`, `Complete`, `Clear list`, `Restore list` or `Sort by time` makes the tiles correct **without any of those methods mentioning the tiles**.
4. With an empty list the tiles read 0, 0, 0 and 0%; no `NaN` anywhere.
5. The three counts always add up to the number of topics, whatever statuses exist.
6. Everything from Days 02-16 still works. No warnings or errors.

**Rules:** no new components. Do not store any of the four numbers in a field you update by hand. No `style="..."`.

**Think first (paper, 4 min)**
- Which single fact do all four numbers come from?
- Draw arrows: which number is worked out from which other number?
- What should the tile say when there are no topics?

**Investigate (DevTools, 4 min)**
Select the percent bar in Elements: which attributes change when you press `Complete`? Which attribute carries the number for assistive software?

**Check**
- [ ] Complete topic 5: tiles read 4, 1, 0 and 80%
- [ ] Clear list: 0, 0, 0, 0%
- [ ] Restore list: back to 3, 1, 1, 60%

---

## Exercises (required, they stay)

### 1. A tile that cannot lie
**Goal:** `notes/day17.md` lists every method of `App` that changes topics, and says for each one whether you had to edit it for the tiles (the answer should be none). Add the case of a topic with status `blocked`: which tile counts it, and why does your rule keep the tiles adding up?
**Think:** what would a tile that lies look like in the version where you store the counts and update them in each method?
<details><summary>Hints</summary>1: count the methods that call `topics.set` or `topics.update`. 2: a stored number needs a second change in every one of them. 3: "not started" can be defined as everything else.</details>

### 2. Break it in place
**Goal:** write a temporary method that changes a topic's status **in place**, wire it to a button, and press it. Record what the row shows and what the tiles show. Then press `Reverse order` and record again. Remove the method.
**Think:** why did the badge change, but the tile did not, and why did the tile catch up after Reverse?
<details><summary>Hints</summary>1: a computed refreshes only when a signal it read announces a change. 2: the badge is checked by the screen, the tile by the signal. 3: Reverse builds a new array, which is an announcement.</details>

### 3. Three ways to count
**Goal:** write the "done count" three ways (a method, a getter, a computed), put a `console.log` in each, show all three, and type three letters into the search box. Record how many lines each logged. Afterwards only the computed remains in the app.
**Think:** the search box does not touch the topics. Which versions noticed that?
<details><summary>Hints</summary>1: a method and a getter in the template run on every screen check. 2: a computed runs only after its dependency changed. 3: the exact numbers vary, the pattern does not.</details>

### 4. Derived, not stored
**Goal:** `Selected: <track>` and the selected topic's title are also computed values now (they used to be getters). In the notes, list every member of `App` that is derived, and name one that must **not** become a computed yet and why. Also write what the compiler says when you try to assign a value to a computed.
**Think:** `planText` (Day 09) reads `savedMinutes`. What would a computed over a plain property do?
<details><summary>Hints</summary>1: find the getters. 2: a plain property announces nothing. 3: the error mentions that `set` does not exist.</details>

---

## Before Day 18
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain lazy, cached, and why in-place changes leave a computed stale

Anything unticked comes with you and is done first on Day 18.
