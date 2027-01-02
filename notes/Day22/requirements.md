# Day 22 Requirements

**Time:** 45 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 21 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: topics that contain subtopics

**Must be true when you finish**
1. A subtopic has its own model file; a topic holds a list of subtopics that may be empty.
2. Topics 1 to 4 carry two or three subtopics each; topic 5 carries none. Open a topic's details: each subtopic shows as a labelled checkbox with a crossed-out look when done, under a line such as `2 of 3 subtopics done`. Topic 5 shows `No subtopics yet.` and no empty list.
3. Ticking or clearing a box changes **only that subtopic**. The line in the card, the new `N of M subtopics done` on the topics line, and `Last action` all agree at once.
4. The card never changes data: it reports **which subtopic of which topic**, using a named type, and `App` makes the change.
5. `Restore list` brings every subtopic back to its starting state. A topic made with `Add topic` has an empty list.
6. Everything from Days 02-21 still works. No warnings or errors. Still three components: `App`, `Sidebar`, `TopicCard`.

**Rules:** model files hold types only. No `any`. No changing a list or object in place. No `style="..."`.

**Think first (paper, 4 min)**
- Draw topic 4 as boxes inside boxes. Which fields are required, which may be missing?
- Who should change a subtopic: the card that shows it or `App` that owns the list? Why?
- To tick one subtopic of topic 4, which objects must be new, and which may stay the same?

**Investigate (DevTools, 4 min)**
Tick a box. In the Console type `$0.checked` after selecting the input in Elements. Does the `checked` **attribute** appear in the HTML? What is the difference between that attribute and the property?

**Check**
- [ ] Tick, clear, tick: the line, the topics line and the log agree each time
- [ ] Topic 5 shows its sentence and nothing else
- [ ] Clear list, then Restore list: all ticks are as at the start

---

## Exercises (required, they stay)

### 1. The in-place shortcut
**Goal:** `notes/day22.md` records, for the shortcut version of the tick (changing `done` on the existing object), what you **predicted** and what you **saw** in three places: the line in the card, the topics line, and `Restore list`. The app ends with the safe version.
**Think:** after the shortcut ran, did the card receive a new `subtopics` list or the same one? What does an input signal do when it receives the same object?
<details><summary>Hints</summary>1: write the three predictions before you try. 2: a `computed` re-runs only when something it read announced a change. 3: where did `Restore list` get its objects from?</details>

### 2. Totals that cannot go wrong
**Goal:** the topics line is always readable: after `Add topic` the total does not change, after `Remove selected` on topic 4 both numbers drop, and after `Clear list` the line still makes sense (you decide what it says for no subtopics at all).
**Think:** `0 of 0 subtopics done` is true. Is it helpful? What would `0 / 0` as a percentage give?
<details><summary>Hints</summary>1: totals are answers, not facts. 2: you already have the pattern from the tiles on Day 17. 3: a message for the empty case is a decision, not a bug fix.</details>

### 3. Empty, missing or unknown?
**Goal:** a decision in `notes/day22.md`: three options for a topic with no parts (`subtopics: []`, `subtopics?:` missing, a topic with a separate "has parts" flag) with one consequence of each for the card, and your app using the first.
**Think:** if the field were optional, which line of the card would need an extra check, and what does a reader of the data learn from `[]` that they cannot learn from "missing"?
<details><summary>Hints</summary>1: ask what `.length` does on `undefined`. 2: a flag that can disagree with the list is two sources of truth (Day 8). 3: the optional note on Day 21 is the same kind of decision.</details>

### 4. Promise or check?
**Goal:** `notes/day22.md` lists **every** place in your app that uses `as` and every place that uses `unknown`, and says for each: does it **check** the value or only **promise** to the compiler?
**Think:** which one would hurt more if the outside world sent something unexpected: the cast in the search box handler or the `unknown` in the favorites loader?
<details><summary>Hints</summary>1: search the project for the two words. 2: an `if` or `Array.isArray` is a check. 3: `event.target` could be anything the browser dispatches on, but your handler is only attached to one `input`.</details>

---

## Before Day 23
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain why a deep change copies every level on the path

Anything unticked comes with you and is done first on Day 23.
