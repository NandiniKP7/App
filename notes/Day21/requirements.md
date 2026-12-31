# Day 21 Requirements

**Time:** 40 min core + 45 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 20 (all earlier exercises included). Read `README.md`. The picture is `ui.svg`.

---

## Core: one model, used everywhere

**Must be true when you finish**
1. A model file `topic.model.ts` describes a topic **once**: its id, title, status, minutes, level and an optional note. `App` no longer declares its own topic shape.
2. Status and level are **closed lists** of allowed values, not free text. A topic written with a status outside the list does not build.
3. `App`'s data, signals and methods, and the card's inputs, all use these types.
4. Two topics carry a short note; the card shows it inside the open details panel, and only when it exists.
5. The screen behaves exactly as on Day 20 apart from the two notes. A status coming from outside as messy text still ends as a correct badge or `Unknown`.
6. No warnings or errors. Still three components: `App`, `Sidebar`, `TopicCard`.

**Rules:** the model file contains only types (no component, no data). No `any`. No `style="..."`.

**Think first (paper, 4 min)**
- Write the fields of a topic and, for each, its allowed values.
- Which fields may be missing? Which must never change?
- Which pieces of the app used to carry free text where a closed list was meant?

**Investigate (DevTools, 4 min)**
Open the Sources panel and search for `TopicStatus` in the built page. Is it there? What does that tell you about when types matter?

**Check**
- [ ] Writing `'finished'` as a status anywhere stops the build
- [ ] Removing the `todo` row from the label table stops the build
- [ ] Notes appear only for the two topics that have one

---

## Exercises (required, they stay)

### 1. A typo that cannot hide
**Goal:** in `notes/day21.md` record the exact compiler message when you give a topic the status `'finished'`, and compare with what the same typo did on Day 10 (a grey badge, no error). The app ends with valid data.
**Think:** which is cheaper for the project, finding the typo in the terminal or in a bug report?
<details><summary>Hints</summary>1: write the typo in the starter data. 2: read the whole message, it names both types. 3: a union lists the allowed texts.</details>

### 2. Optional and read-only
**Goal:** the note works as required, and you have tried assigning to a topic's `id`. Record both messages. Explain in the notes what the compiler forced you to write at the place where the note is read.
**Think:** if `note` were not marked optional, what would you have to put in every topic?
<details><summary>Hints</summary>1: an optional value may be `undefined`. 2: you meet the check in the card's calculation of the details text. 3: to change a topic, build a new object.</details>

### 3. Data from outside
**Goal:** prove that a status written as `'blocked'` (forced past the compiler, as outside data would be) still shows the `Unknown` badge. In the notes explain why the compiler cannot protect against such data, and name two places in your app where outside data enters.
**Think:** should `'blocked'` become a fourth allowed status instead? What would that change?
<details><summary>Hints</summary>1: types are erased in the built app. 2: saved text and, later, server responses. 3: a new status needs a label, a colour and meaning in the action bar and tiles.</details>

### 4. Where the compiler helps, where it does not
**Goal:** add a fourth status to the union **temporarily** and list every place where the build complains. Then list one place that no error pointed to but that would still need a change. Remove the extra status afterwards.
**Think:** which places did the model protect, and which needed your memory?
<details><summary>Hints</summary>1: the label table is a complete record. 2: CSS class names are plain text. 3: tiles and action bar rules compare with specific statuses.</details>

---

## Before Day 22
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain why types do not replace checking outside data

Anything unticked comes with you and is done first on Day 22.
