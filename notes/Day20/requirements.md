# Day 20 Requirements

**Time:** 40 min core + 50 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 19 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: the app talks to the outside

**Must be true when you finish**
1. The browser tab's title reads `LearnBuddy · N% done`, where N is the percentage shown in the tile, and it changes when the percentage changes.
2. The console prints `Selected topic is now: <title>` at the start and every time the selected topic's title changes.
3. A debug line at the bottom of the Topics section shows the same text as the tab title.
4. The title text is produced by one calculated value; the effect only copies it to the tab.
5. Everything from Days 02-19 still works. No warnings or errors.

**Rules:** no new components. Effects are created in the component's constructor. An effect must not write any signal. No `style="..."`.

**Think first (paper, 4 min)**
- Which part of today's work calculates a value, and which part touches something outside the app?
- Which signals will the logging effect read? Which user actions change them?
- What should the tab say when there are no topics?

**Investigate (DevTools, 4 min)**
Open the Console, then press `Select next`. How many lines appear per press? Then press `Reverse order`: how many?

**Check**
- [ ] Complete a topic: the tab title and the debug line change together
- [ ] Clear list: the tab says `0% done`
- [ ] No effect call appears outside the constructor

---

## Exercises (required, they stay)

### 1. Which presses wake the effect?
**Goal:** `notes/day20.md` has a table of at least eight actions (for example `Select next`, `Reverse order`, `Sort by time`, `Complete` on another topic, `Complete` on the selected topic, `Hide done topics`, `Clear list`, typing in the search box) with your **prediction** of whether the logging effect runs, then what you **saw**.
**Think:** the effect reads a computed. When does a computed pass a change on, and when does it keep quiet?
<details><summary>Hints</summary>1: the console shows every run. 2: a recalculated computed with the same answer notifies nobody. 3: the search box is not a signal the effect read.</details>

### 2. Favorites that survive a refresh
**Goal:** star two topics, reload the page, and the stars are still there. Corrupt the stored text by hand (in DevTools, Application tab) and reload: the page still opens, with no stars. In the notes explain what would happen if the signal started empty and the saved list were loaded afterwards.
**Think:** an effect runs once at the start. What would that first run write?
<details><summary>Hints</summary>1: the Application tab shows local storage. 2: load before the effect can run. 3: stored text can be anything, so parse it carefully.</details>

### 3. One settled line
**Goal:** a delayed log prints `Settled on: <title>` one second after the **last** of several quick `Select next` presses. In the notes record how many lines you get with the cleanup in place, and how many you predict without it.
**Think:** what does `onCleanup` actually cancel?
<details><summary>Hints</summary>1: the first press starts a timer. 2: the second press runs the effect again. 3: the old timer needs to be stopped before the new one starts.</details>

### 4. Effect, computed, method or handler?
**Goal:** a table in the notes classifying at least six jobs: build the tab text; count done topics; log the selection; save favorites; enable or disable `Pause`; react to the press of `Complete`. For each: the right tool and one sentence why. The app contains no effect that only copies one signal into another.
**Think:** which job stays inside the app, and which reaches outside?
<details><summary>Hints</summary>1: calculating is `computed`. 2: touching the browser outside the page is `effect`. 3: a button press is an event handler.</details>

---

## Before Day 21
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can say when an effect is the wrong tool

Anything unticked comes with you and is done first on Day 21.
