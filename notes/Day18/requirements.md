# Day 18 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 17 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: a card that works things out for itself

**Must be true when you finish**
1. The line under each title (`45 min · Medium`) is produced by one named calculation inside the card, from the card's own inputs; the template only displays its result.
2. The status badge text and its class are also calculated inside the card; the card's template has no `@switch`. Unknown statuses still show a neutral `Unknown` badge.
3. Each card has a `Details` button. Pressing it reveals one sentence under the card (`About 45 minutes at Medium level.`) and the button's word becomes `Hide`; pressing again hides it.
4. Each card remembers its own open or closed state; opening one card never opens another.
5. The button tells assistive software whether the panel is open, and its accessible name includes the topic.
6. Everything from Days 02-17 still works. No warnings or errors.

**Rules:** the open/closed state lives in the card, not in `App`. No field copies of inputs. No `style="..."`.

**Think first (paper, 4 min)**
- For each member of the card: who changes it (parent, card, nobody)?
- What should the card show for a topic with no minutes?
- If the card's details are open and the parent presses `Reverse order`, where should the open panel go?

**Investigate (DevTools, 4 min)**
Press `Details` and watch the Elements panel: which element appears, and which attribute on the button changes?

**Check**
- [ ] Open two cards, press Reverse: the same two topics are open
- [ ] Press Clear then Restore: all closed
- [ ] Press `Complete` on a topic: its badge changes, its details state does not

---

## Exercises (required, they stay)

### 1. What recomputes?
**Goal:** put a temporary `console.log` inside the card's `meta` calculation. Press `Complete` on one topic, then `Sort by time`, then change nothing. In `notes/day18.md` record, for each action, how many times `meta` ran and why. Remove the log.
**Think:** `Complete` changes a topic. Does it change that card's minutes or difficulty?
<details><summary>Hints</summary>1: a computed runs again only if something it read announced a change. 2: count the lines in the console. 3: a card that is moved is not recreated; a card that is rebuilt runs its formulas again.</details>

### 2. Whose state is it?
**Goal:** a table in the notes: for `Reverse order`, `Sort by time`, `Clear list` then `Restore list`, and a deliberate experiment with the list tracked by position, say what happens to an **open** details panel, first as a prediction, then as an observation. The app ends tracked by the topic's id.
**Think:** what exactly is "the same card" for Angular in each case?
<details><summary>Hints</summary>1: state lives in the card object. 2: tracking by id moves objects with topics. 3: tracking by position keeps the object and changes its inputs.</details>

### 3. The stale copy
**Goal:** add a temporary field that copies an input in its initializer (for example a text built from the status), display it on the card, and record what it shows for a done topic at first and after pressing `Complete` on another. Then remove it. In the notes explain in two sentences why a computed fixes both problems.
**Think:** when does a field initializer run compared with the moment the parent hands over the inputs?
<details><summary>Hints</summary>1: the card object exists before its inputs are filled. 2: the default value is all it can see. 3: a computed is run later, when read, and again after changes.</details>

### 4. Logic in the template or in the class?
**Goal:** the badge works for all of: `done`, `in-progress`, `todo`, `blocked`, and an empty status. In the notes: one gain and one cost of the lookup-and-computed version compared with Day 10's `@switch`, and how you would check the five cases without clicking.
**Think:** if a fourth real status is introduced next month, how many places must change in each version?
<details><summary>Hints</summary>1: one version is a list of branches, the other a table. 2: a class can be tested without drawing anything. 3: an unknown key must still land somewhere safe.</details>

---

## Before Day 19
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can sort any member of the card into parent-owned, card-owned or calculated

Anything unticked comes with you and is done first on Day 19.
