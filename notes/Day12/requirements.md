# Day 12 Requirements

**Time:** 45 min core + 40 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 11 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: the Topic card becomes a component

**Must be true when you finish**
1. A new component `TopicCard` (selector `app-topic-card`) exists, created with the CLI, tests skipped.
2. Each topic row in `App` is now the number chip, one `<app-topic-card>`, and the position labels.
3. The card shows the checkbox, title, status badge and Start button, from two values handed in by the parent: the topic's name and its status.
4. The screen looks **identical** to Day 11 (chips, stripes, labels, count line, tooltips, badges, Start rule, Unknown badge).
5. Clear, Restore, Reverse and ticking still behave exactly as before.
6. No warnings or errors. Only three components exist: `App`, `Sidebar`, `TopicCard`.

**Rules:** the card must not read anything from `App`. No `style="..."`. Rules about the card's elements live in the card's CSS file.

**Think first (paper, 4 min)**
- Draw one row and circle everything that describes **one topic**. Everything else is about the list.
- Which values does the card need from outside? Which does it work out itself?
- Which file does each existing CSS rule belong to afterwards?

**Investigate (DevTools, 4 min)**
Select the title in Elements. Which element is its parent? What is the `display` of `app-topic-card` before and after you add the host rule?

**Check**
- [ ] Side by side with yesterday's screenshot: no difference
- [ ] A topic with status `blocked` still shows `Unknown`
- [ ] Reverse: the ticked topic keeps its tick

---

## Exercises (required, they stay)

### 1. Who owns what?
**Goal:** `notes/day12.md` has a table of every piece of a row (chip, tooltip, zebra, labels, checkbox, title, badge, Start, the `li` itself) with the owner (`App` or `TopicCard`) and a one-line reason. The app matches the table.
**Think:** which piece was hardest to place, and what would break if you put it in the other component?
<details><summary>Hints</summary>1: ask "would this still be true if the card sat in a different list?" 2: the loop values do not exist outside `@for`. 3: the tag `li` must stay a direct child of `ul`.</details>

### 2. Three small sabotages
**Goal:** break the app three ways, one at a time, and record **before** you look what you expect and **after** what you see: (a) misspell one input name in the parent, (b) take the component out of the parent's `imports`, (c) read an input in the card without the round brackets.
**Think:** which of the three is caught by the terminal, which by the browser console, which only by your eyes?
<details><summary>Hints</summary>1: read the first line of each message, it names the culprit. 2: you met (b) on Day 04. 3: the third one produces text, not an error.</details>

### 3. The child may not write
**Goal:** inside the card's class try to **assign** a new value to an input (for example give `name` another value). Note what the tools say. In the notes, name the two places where the card's title could legally be changed.
**Think:** if a child could change what the parent gave it, which copy would the parent's list show?
<details><summary>Hints</summary>1: an input is read-only for the child. 2: read the compiler message, not just its colour. 3: the true owner of the title is the array in `App`.</details>

### 4. Every state of one card
**Goal:** a table of at least five states of a **single card** (title, status and which parts render): normal, empty name, very long name, unknown status, done. Include what the checkbox's accessible name becomes when the name is empty.
**Think:** which state does the card not protect itself from, and who should prevent it, the parent or the card?
<details><summary>Hints</summary>1: an empty text is a valid text. 2: the label of the checkbox is built from the name. 3: Day 13 gives inputs a way to insist on a value.</details>

---

## Before Day 13
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg` and yesterday's screen
- [ ] You can say how data travels from `App` to the card and why it cannot travel back

Anything unticked comes with you and is done first on Day 13.
