# Day 09 Requirements

**Time:** 45 min core + 35 min exercises. **The exercises are required and stay in your app.**
**Start from:** your finished Day 08. Read `README.md`. The picture is `ui.svg`.

---

## Core: today's check-in

**Must be true when you finish**
1. Under the cards: a section `Today's check-in` with the question `How much time do you have today?` and four choices: **15 min**, **30 min**, **60 min**, **Rest day**, exactly one chosen at a time. Start: 30.
2. A `Save plan` button and a line `Today's plan: 30 minutes`.
3. Choosing a different option does **not** change the plan line until you press Save.
4. Clicking the **text** of an option chooses it. The chosen option looks chosen.
5. Everything from Days 02-08 still works.

**Rules:** no new components, no `style="..."`. The plan is stored as a **number** of minutes.

**Think first (paper, 3 min)**
- How many properties do you need for this form, and what is each one's job?
- What does "Rest day" mean as a number?
- What happens in the browser if two options have different `name`?

**Investigate (DevTools, 5 min)**
Add `{{ typeof draftMinutes }}` somewhere. Click each option. What does it say?

**Check**
- [ ] Choose 60, don't save: plan still says 30
- [ ] Save: plan says 60
- [ ] Keyboard: Tab into the group, arrow keys change the choice

---

## Exercises (required, they stay)

### 1. Number or text?
**Goal:** `notes/day09.md`: what `typeof` showed for both ways of writing the value, and the effect on a comparison between draft and saved. The app uses numbers.
**Think:** why would `'30' === 30` be false while both print as 30?
<details><summary>Hints</summary>1: bracket vs no bracket on the value. 2: try it on one option only. 3: print the type in the template.</details>

### 2. Draft and saved
**Goal:** a short note describing what each of the two properties is for, and a test: pick 15, do not save, pick 60, save: the plan says 60 and **never** showed 15.
**Think:** which user mistake does this protect the learner from?
<details><summary>Hints</summary>1: radios talk to one property, the plan to another. 2: a method copies one into the other. 3: derived text uses the saved one.</details>

### 3. Nothing to save
**Goal:** `Save plan` is disabled whenever the draft equals the saved plan, including right after loading the page and right after saving.
**Think:** is the rule stored somewhere or calculated each time? Which Day taught you this?
<details><summary>Hints</summary>1: you bound disabled before. 2: compare two properties. 3: it only works if both are the same type.</details>

### 4. Rest day
**Goal:** saving `Rest day` shows `Today's plan: Rest day. No study today.` and **never** `0 minutes`.
**Think:** is the zero special data or a special message? Where should that decision live?
<details><summary>Hints</summary>1: a getter returns the sentence. 2: a ternary chooses between two sentences. 3: the option's value is a number.</details>

---

## Before Day 10
- [ ] All four exercises done and **still in your app**
- [ ] Screen matches `ui.svg`
- [ ] You can explain `[(ngModel)]` as the sum of two bindings

Anything unticked comes with you and is done first on Day 10.
