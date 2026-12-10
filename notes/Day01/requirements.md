# Day 01 Requirements

**Time:** 30 min core + 30 min exercises. **The exercises are required and stay in your app.**
**Before you start:** terminal, editor, Chrome or Edge, Node 20.19+. Read `README.md`. The picture of the finished screen is `ui.svg`.

---

## Core: the landing screen

**Must be true when you finish**
1. Project `learnbuddy` runs at `http://localhost:4200/` and shows **your** screen.
2. The whole window is dark teal `#0e3441`: no white edge, **no scroll bar at any window height**.
3. Title `❖ LearnBuddy`: white, bold, large, centered, about 100-140px below the top.
4. Tagline `Learn · Practice · Improve`: centered, smaller, pale teal `#bcd6da`.
5. Each is the HTML element that matches its meaning (main heading, paragraph).
6. No leftover starter code and no warnings in the terminal.

**Rules:** one component (`App`). No `style="..."`. Each CSS rule goes in exactly one place: whole page, or this screen only?

**Think first (paper, 3 min)**
- Which elements, nested how?
- Which styles are page-wide and which belong to this screen?
- The window is 900px tall, then 400px. How tall is the teal each time?

**Investigate (DevTools, 5 min)**
Where does the `body`'s default margin come from? Why is an `h1` big and bold before you write any CSS?

Stuck for 15 minutes? Open `walkthrough.md`. Open a hint only after 10 minutes.

**Check**
- [ ] Teal on all four edges, no scroll bar, at any window height
- [ ] Title and tagline centered, tagline paler
- [ ] You can name the element of each in DevTools and say why
- [ ] No errors or warnings (terminal and browser console)

---

## Exercises (required, they stay)

### 1. Make the title the star
**Goal:** the title is at least **3x** the tagline's size (measure both), mint `#e3f5ed`. The gap from the top of the window to the title is **100-120px**. Only the title changes.
**Think:** that gap is two numbers added together. Which two? Which one do you change?
<details><summary>Hints</summary>1: headings have built-in sizes (DevTools: "user agent stylesheet"). 2: select only the h1 inside .landing. 3: one rule with two declarations; change one number in the .landing rule.</details>

### 2. What does LearnBuddy teach?
**Goal:** `HTML`, `CSS`, `Angular` under the tagline: a **real list**, centered, **no bullets**, small gaps between lines.
**Think:** add it with no CSS first. What looks wrong, and which values cause it? (DevTools.)
<details><summary>Hints</summary>1: the browser gives lists left padding and bullets. 2: two properties fix it (README concept 14). 3: selector shape .landing ul { }; spacing belongs to the li.</details>

### 3. What next?
**Goal:** a green `#15965f` **button** labelled `Start learning`, below the list. White text, room around the text, centered. It does nothing yet.
**Think:** `.landing` says `color: white`. Will the button text be white? **Predict, then look.** Why is it centered without special help?
<details><summary>Hints</summary>1: some elements do not take their parent's text color. 2: you need background, color, border and padding. 3: selector shape .landing button { }.</details>

### 4. What is it built with?
**Goal:** a line `Built with Angular` below the button. Only the word `Angular` is a link to `https://angular.dev`, **readable on teal** and still **looks like a link**.
**Think:** is the default link color readable on dark teal? Does `.landing p`'s color reach the link?
<details><summary>Hints</summary>1: the link element is the anchor, with an attribute for the address. 2: the anchor goes inside the paragraph, around the word only. 3: one rule for .landing a with a color.</details>

---

## Before Day 02
- [ ] All four exercises done and **still in your app**
- [ ] The screen matches `ui.svg`
- [ ] You can explain why the button text was not white automatically

Anything unticked comes with you and is done first on Day 02.
