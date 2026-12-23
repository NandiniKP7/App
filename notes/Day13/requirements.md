# Day 13 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 12 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: a card that sets rules

**Must be true when you finish**
1. Each topic has a **duration** and a **difficulty** (`Easy` or `Medium`), shown under its title as `45 min · Medium`.
2. The card's `name` is **required**: using the card without a name stops the build.
3. A missing status means `todo`; a missing duration means 0 minutes; a missing difficulty means `Easy`.
4. The card's difficulty input is known to the parent by the public name `level`.
5. Messy status text (capital letters, spaces around it) still produces the right badge.
6. Everything from Days 02-12 still works and looks the same.

**Rules:** the `Topic` interface stays the single description of a topic (extend it). Do not change the parent's data to hide a card problem. No `style="..."`.

**Think first (paper, 4 min)**
- For each of the four inputs: is there a sensible value when nobody says anything?
- Where could messy status text be cleaned: in the data, in the parent, in the card? What does each choice cost?
- What should a row show when the duration is 0?

**Investigate (DevTools, 4 min)**
Hover over the `app-topic-card` in Elements: it has no attributes for your inputs. Why not? Where did the values go?

**Check**
- [ ] Remove `[name]` for a moment: the terminal complains; put it back: clean
- [ ] A topic whose status is `'DONE'` shows `Done` and no Start
- [ ] Reverse and Clear still behave

---

## Exercises (required, they stay)

### 1. Required or default?
**Goal:** in `notes/day13.md` a table of the four inputs: required or default, the default, and one sentence why. Prove two rows by experiment: leave out `name`, then leave out `status`, and record what each does.
**Think:** if `name` had a default of `'Untitled'`, which bug would become invisible?
<details><summary>Hints</summary>1: one omission stops the build, the other is accepted. 2: ask whether a row without a title helps anyone. 3: a default is a decision made for the parent.</details>

### 2. One name outside, another inside
**Goal:** rename the card's own property for difficulty to something else of your choice **without touching `app.html`**, and the screen is unchanged. Notes: when is an alias a good idea, when is it a smell?
**Think:** what would you have had to edit in every parent if there were no alias?
<details><summary>Hints</summary>1: the parent's binding name is the alias text. 2: only the card's class and template use the private name. 3: one more name to remember is the price.</details>

### 3. Clean it where?
**Goal:** a topic whose status text is messy (try upper case, and spaces around the text) renders correctly. In the notes list **three places** the cleaning could live, and say which you chose and what the choice hides.
**Think:** if the data is dirty, who should find out, and does your transform tell them?
<details><summary>Hints</summary>1: the data array, the parent's binding, the card. 2: the transform sees every parent's value. 3: silently fixing means nobody repairs the source.</details>

### 4. What does the second line say?
**Goal:** the detail line is honest in every case: 30 minutes, 0 minutes (`No estimate`), a negative number, and text that is not a number (try passing the text `abc` through an attribute, then remove it). Record the line you get for each.
**Think:** is a default difficulty of `Easy` honest when nobody supplied one?
<details><summary>Hints</summary>1: an attribute written without brackets is text. 2: not-a-number compares false with everything. 3: if a default would mislead, requiring the input may be better.</details>

---

## Before Day 14
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain required versus default, and what `transform` can and cannot fix

Anything unticked comes with you and is done first on Day 14.
