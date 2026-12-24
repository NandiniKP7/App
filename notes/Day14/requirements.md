# Day 14 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 13 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: buttons that announce

**Must be true when you finish**
1. A topic that is not done shows two buttons, `Start` and `Complete`; a done topic shows one, `Review`.
2. Pressing any of them updates a line under the list: `Last action: <what happened>: <topic title>`. Before any press it says `Last action: Nothing yet`.
3. The card announces with **the topic's id**; the parent works out the title.
4. The card does not change its own badge or any data.
5. Every button has an accessible name that includes its topic.
6. Everything from Days 02-13 still works. No warnings or errors.

**Rules:** the card must not import or read anything from `App`. No `style="..."`. Only the three allowed components.

**Think first (paper, 4 min)**
- Which direction does each arrow go: topic id, button press, title text?
- Who knows the title of topic 4, the card or the parent? Does the card need it?
- What should the log say if the id is not in the list?

**Investigate (DevTools, 4 min)**
Tab to a `Complete` button and read its accessible name in the Accessibility pane. Is the topic named?

**Check**
- [ ] Press each kind of button on two different rows: the line names the right topic
- [ ] Reverse, then press: still the right topic (the id travels with the card)
- [ ] The badge never changes today

---

## Exercises (required, they stay)

### 1. Whose `$event`?
**Goal:** `notes/day14.md` records what `$event` contains in two places: on a listener for the card's `(started)`, and on a listener for a plain button's `(click)` (try both by temporarily logging it). The app ends showing titles, not raw ids.
**Think:** both are called `$event`. What decides what is inside?
<details><summary>Hints</summary>1: log the value to the browser console. 2: one comes from the browser, one from a call to `emit`. 3: `typeof` tells you what it is.</details>

### 2. Who may change the badge?
**Goal:** pressing `Complete` leaves the badge as it was. In the notes list three ways the badge could change, which of them keep **one** source of truth, and which one you would build.
**Think:** if the card remembered "I am done" on its own, what would `Clear list` then `Restore list` show?
<details><summary>Hints</summary>1: the card has an input for status; can it assign to it? 2: a card with its own copy of a fact disagrees with the array. 3: the owner changes the data and passes it down again.</details>

### 3. How much goes in the message?
**Goal:** break it on purpose: make the card emit text instead of a number and read the message. Then write the table of three designs (separate outputs with the id; one output with an object holding id and action; no payload and the parent writes the id itself) with one gain and one cost each. The app keeps separate outputs with the id.
**Think:** with no payload the card would not need `topicId`. What would the parent's template look like, and what could go wrong when the card sits somewhere else?
<details><summary>Hints</summary>1: the compiler reports the payload type. 2: a parent inside `@for` can use the loop item in its listener. 3: fewer inputs on the card versus a card that cannot say who it is.</details>

### 4. The silent output
**Goal:** remove one of the three listeners from the parent: nothing breaks, nothing is reported. Record this, then write in the notes a test you would add (what you press, what you assert) so the missing listener is caught.
**Think:** why does Angular not warn you? What does that tell you about where to put your checks?
<details><summary>Hints</summary>1: nobody has to listen to an announcement. 2: a test acts like the user. 3: assert on the visible line, not on the code.</details>

---

## Before Day 15
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can draw the arrows: ids down as inputs, announcements up as outputs

Anything unticked comes with you and is done first on Day 15.
