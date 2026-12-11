# Day 02: The App Shell (project tour, box model, flexbox)

![What we build today](ui.svg)

Yesterday the whole window was one teal screen. Real apps have a **shell**: a fixed side menu on the left and a content area on the right. Today you build that shell, and you learn the two ideas that make it possible: **the box model** and **flexbox**. You also take a tour of the files the CLI created, so the project stops feeling like magic.

## What you will learn
**Angular:** what happens between `ng serve` and your text appearing (`index.html` -> `main.ts` -> `app.config.ts` -> `App`); what `package.json` and `angular.json` are for; what `public/` is.
**HTML:** `aside`, `nav`, `main`, nested lists for a menu.
**CSS:** the box model (content, padding, border, margin), `width`, `border-radius`, `display: flex`, `flex: 1`, `gap`.

---

## Part 1: How the page appears (Angular)

### 1. The startup chain
Your browser only ever loads one page: `src/index.html`. Open it. The important line is:
```html
<body>
  <app-root></app-root>
</body>
```
`<app-root>` is not a real HTML element. It is an empty placeholder with a made-up name. Angular finds it and puts your component inside.

How does Angular know what goes in there? Follow the chain:

1. **`index.html`** has the placeholder `<app-root>`.
2. **`src/main.ts`** is the first TypeScript file that runs. It says "start Angular with the `App` component and this configuration" (the function is called `bootstrapApplication`).
3. **`src/app/app.ts`** declares `App` with `selector: 'app-root'`. The selector is the name of the placeholder it fills. Same name = they connect.
4. **`src/app/app.config.ts`** holds app-wide settings (called *providers*). You do not touch it for a while.
5. **`app.html` and `app.css`** are the template and styles of `App`.

> QE comparison: `index.html` is like the HTML page Playwright opens. `<app-root>` is the empty container; Angular fills it at runtime. That is why "View Source" shows an almost empty page but DevTools (Elements) shows everything.

### 2. The other files in the project root
| File or folder | What it is | Touch it? |
|---|---|---|
| `package.json` | List of libraries and **scripts**. `npm start` runs `ng serve`. | Rarely |
| `angular.json` | Settings for the CLI: where the source is, how to build, which global CSS to load. | Rarely |
| `tsconfig.json` | TypeScript settings. | Later |
| `public/` | Files served as-is (images, favicon). Used on Day 07. | Yes, later |
| `src/styles.css` | Global CSS (you used it on Day 01). | Yes |
| `node_modules/` | Downloaded libraries. Huge. Never edit it. | Never |

Open `package.json` and find `"scripts"`. Those commands (`start`, `build`) are what `ng serve` and `ng build` run for you.

---

## Part 2: The box model (CSS)

### 3. Every element is a box
In the browser, **every** element, even a word-sized `<span>`, is a rectangular box. A box has four layers, from inside to outside:

```
+----------------------------- margin (outside space) ------+
|  +------------------------- border ---------------------+ |
|  |  +--------------------- padding ------------------+  | |
|  |  |            content (text, children)             |  | |
|  |  +-------------------------------------------------+  | |
|  +-------------------------------------------------------+ |
+------------------------------------------------------------+
```

- **content**: the text or child elements.
- **padding**: space **inside** the box, between content and border. The background color covers it.
- **border**: a line around the padding.
- **margin**: space **outside** the box, pushing other boxes away. It is always transparent.

Quick rule: *padding is inside the colour; margin is outside the colour.*

### 4. Shorthand
```css
padding: 24px;            /* all four sides */
padding: 24px 16px;       /* top+bottom 24, left+right 16 */
padding: 10px 12px 8px 4px; /* top right bottom left (clockwise) */
margin-bottom: 32px;      /* one side only */
```

### 5. How wide is a box? (`box-sizing`)
By default `width: 220px` means the **content** is 220px. Padding and border are added on top, so the box becomes wider than you said. Day 01's `box-sizing: border-box` flips this: `width` then includes padding and border. Use it on any box that has both a width and padding:
```css
.sidebar { width: 220px; padding: 24px 16px; box-sizing: border-box; }
```
Now the sidebar is exactly 220px wide in total.

### 6. Rounded corners
`border-radius: 16px;` rounds all four corners. Bigger number, rounder. It works on any box that has a background.

### 7. See the box in DevTools
Press `F12`, pick an element in Elements, open the **Computed** tab. A diagram shows margin (orange), border, padding (green), content (blue) with the real numbers. You will use this in Exercise 2.

---

## Part 3: Layout with flexbox (CSS)

### 8. Why we need it
By default block elements stack top to bottom. To put the sidebar **beside** the main area you need a layout tool. The modern one is **flexbox**.

```css
.shell { display: flex; }
```
That one line changes how the **children** of `.shell` behave: they line up in a row, left to right. The parent is the *flex container*; the children are *flex items*.

### 9. Giving items sizes
- A fixed item: `width: 220px;` (the sidebar).
- A stretchy item: `flex: 1;` (the main area). It means "take all the space that is left over".

```css
.shell   { display: flex; }
.sidebar { width: 220px; }
.main    { flex: 1; }
```
Resize the window: the sidebar stays 220px, the main area grows and shrinks. That is the whole shell.

### 10. `gap`
`gap` puts space **between** flex items without margin tricks. Example: if the nav list is a flex column, `gap: 4px` puts 4px between every pair of items, and no extra space before the first or after the last.

Which spacing tool for which job?
- **padding**: breathing room inside a box (card edge to its text).
- **margin**: space between a box and its neighbours, when you do not control the parent.
- **gap**: space between the children of a flex (or grid) parent.

### 11. Items can shrink
Flex items are allowed to **shrink** when there is not enough room. A sidebar with `width: 220px` can squeeze below 220px in a very narrow window. `flex-shrink: 0` forbids it. You will meet this in Exercise 4.

### 12. `min-height: 100vh`
`vh` is "1% of the window height". `min-height: 100vh` means "at least as tall as the window". On a flex container, the items stretch to the same height, so the dark sidebar fills the left edge top to bottom.

---

## Part 4: The HTML for a shell

### 13. Elements that say what a region is
| Element | Meaning |
|---|---|
| `<aside>` | Side content: our menu column |
| `<nav>` | A group of navigation links |
| `<main>` | The main content of the page (use it **once**) |
| `<ul>` / `<li>` | Unordered list / list item: a menu is a list of choices |

You could build the same picture with only `<div>`. Screen readers and teammates read the meaning, so we prefer the specific elements.

### 14. The structure of the page
```
div.shell
 ├─ aside.sidebar
 │   ├─ div.brand          ❖ LearnBuddy
 │   └─ nav > ul > li x4   Dashboard, My Learning, Calendar, My Diary
 └─ main.main
     └─ div.hero           yesterday's landing content
```

Compare with `ui.svg`: the left column is `aside`, the right area is `main`, the teal rounded card is `.hero`. Yesterday's `.landing` simply becomes `.hero` and shrinks into a card.

### 15. Names of classes
A class name should say what the thing **is** (`sidebar`, `hero`), not how it looks (`dark-teal-box`), because the look will change and the name should not.

---

## Common problems
- **The sidebar is on top of the main area, not beside it.** `display: flex` is on the wrong element, or missing on the parent.
- **The teal sidebar stops halfway down.** The flex container has no `min-height: 100vh`.
- **Scroll bar appears.** A box with width/height plus padding but no `box-sizing: border-box`.
- **`.hero` looks unstyled.** You renamed the class in HTML but not in CSS (or the reverse).
- **The browser shows the old page.** The terminal shows a red error; fix it and save again.

## Recap
- `index.html` has `<app-root>`; `main.ts` starts Angular; the `selector` of `App` links them.
- Box model: content, padding, border, margin. `box-sizing: border-box` makes `width` include padding and border.
- `display: flex` on a parent puts its children in a row; `flex: 1` takes the leftover space; `gap` spaces them.
- `aside`, `nav`, `main` name the regions of a page.

## Next
Open `requirements.md`: the core shell plus four required exercises. Use `walkthrough.md` only when stuck.
