# Day 19 Requirements

**Time:** 45 min core + 50 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 18 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: an action bar for the selected topic

**Must be true when you finish**
1. Under the selection line is an action bar with `Start lesson`, `Pause`, `Mark complete` and `Remove selected`, acting on the **selected** topic.
2. Each button is enabled only when it makes sense: `Start lesson` for a topic not started, `Pause` for a topic in progress, `Mark complete` for any topic not done, `Remove selected` whenever a topic is selected. With nothing selected all four are disabled.
3. `Add topic` appends a new topic (not started, 30 min, Easy), selects it and logs it; `Remove selected` removes the topic, selects the first remaining one (or none) and logs it.
4. After any of these the tiles, the badges, the buttons and the log line are all correct, with no extra code for them.
5. The log line also reads `Actions so far: N`, counting every logged action.
6. Everything from Days 02-18 still works. No warnings or errors.

**Rules:** no new components. Whether a button is enabled is **calculated**, never stored. A removed topic must leave no trace in the favorites. No `style="..."`.

**Think first (paper, 5 min)**
- Draw a table: rows are the four statuses (`todo`, `in-progress`, `done`, unknown) plus "nothing selected"; columns are the four buttons. Fill in enabled or disabled.
- What is the smallest set of facts the whole action bar depends on?
- When the last topic is removed, what is selected, and which buttons are enabled?

**Investigate (DevTools, 4 min)**
Select a disabled button in Elements: which attribute does it have? Press `Tab` through the action bar: which buttons receive focus?

**Check**
- [ ] Select a topic in progress: only `Start lesson` is disabled
- [ ] Mark it complete: `Mark complete` and `Pause` are now disabled, tiles update
- [ ] Remove every topic one by one: no errors, empty message appears, buttons disabled

---

## Exercises (required, they stay)

### 1. The availability table
**Goal:** `notes/day19.md` holds the filled-in table from the "Think first" section (including an unknown status such as `blocked`). Your app matches every cell. Also record what would break if the enabled state were stored in a variable updated by each method.
**Think:** after `Reverse order` nothing about the selected topic changed. Which version of the app needs no code for that case?
<details><summary>Hints</summary>1: one fact decides all four buttons. 2: stored flags must be updated by every method that can change the fact. 3: an unknown status can be completed but not started.</details>

### 2. The id that came back
**Goal:** reproduce the bug on purpose: star the topic with the highest id, remove it **without** cleaning the favorites, then add a topic. Record what you see. Restore the clean behaviour, then write in the notes the other possible fix (never reuse an id), its cost, and why you chose yours.
**Think:** what fact would the other fix have to add to the app?
<details><summary>Hints</summary>1: the new id is the highest id plus one. 2: favorites hold ids. 3: a counter that only grows is one more signal to keep correct.</details>

### 3. Hide done topics
**Goal:** the `Hide done topics` toggle hides finished topics from the list only: the tiles still count them, chips renumber, `First`/`Last` follow the visible rows, the toggle looks pressed and the count line says `done topics hidden`. If the selected topic becomes hidden, the selection line says so. Two different empty-list messages exist (cleared versus everything hidden).
**Think:** with the filter on, press `Mark complete` on the selected topic. What do the list, the tiles and the selection line show, and which of those is a decision of yours?
<details><summary>Hints</summary>1: the filter is a view, the data is not touched. 2: the tiles read the full list. 3: the selected topic may no longer be in the visible list.</details>

### 4. Facts and answers
**Goal:** in the notes, list every signal and computed in `App` and mark each **fact** or **derived**. Then explain why `actionCount` is a fact, and name one derived value you could wrongly have stored.
**Think:** `actionCount` could be calculated if you kept a list of all actions. Would you want that list?
<details><summary>Hints</summary>1: a fact cannot be worked out from other signals. 2: the four `can...` values are the classic wrongly stored ones. 3: adding a list to avoid one counter trades one fact for a bigger one.</details>

---

## Before Day 20
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain minimal state with the action bar as the example

Anything unticked comes with you and is done first on Day 20.
