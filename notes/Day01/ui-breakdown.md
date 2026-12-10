![Day 01 screen](ui.svg)

# Topic 01: Angular Application Setup & Architecture, Day 01: Create the App

The picture shows the **finished** Day 01: the core project plus the four required exercises. The orange tags in the picture are labels, not part of the app.

## What is new today
- A new Angular project named `learnbuddy`, running at `http://localhost:4200/`.
- One component, `App`, that shows a dark teal landing screen.
- The first HTML elements (`div`, `h1`, `p`, `ul`, `li`, `button`, `a`) and the first CSS rules.
- DevTools (`F12`) to inspect HTML and CSS.

## Components

| Component | Owns (what it shows) | Data (exact values) | File |
|---|---|---|---|
| `App` | The whole landing screen: title, tagline, a list of three topics, a button and a link | Title `❖ LearnBuddy`. Tagline `Learn · Practice · Improve`. List: `HTML`, `CSS`, `Angular`. Button: `Start learning`. Footer line: `Built with Angular` (link to `https://angular.dev`) | `src/app/app.ts`, `src/app/app.html`, `src/app/app.css` |
| (global) | Page-wide defaults | `margin: 0`, font `Arial, sans-serif` | `src/styles.css` |

Only one component exists today. Everything on the screen is a section inside it.

## HTML elements used

| Element | What it does on screen |
|---|---|
| `<div class="landing">` | Container for the whole screen. The class lets CSS style it |
| `<h1>` | The title `❖ LearnBuddy`: the biggest text, mint |
| `<p>` (tagline) | `Learn · Practice · Improve`: pale teal, smaller |
| `<ul>` + 3 `<li>` | The list `HTML`, `CSS`, `Angular`: centered, no bullets |
| `<button>` | The green `Start learning` button. It does nothing yet |
| `<p>` + `<a href>` | `Built with Angular`, with only `Angular` as a link |

## CSS used

| Rule | File | What it does on screen |
|---|---|---|
| `body { margin: 0; font-family: Arial, sans-serif; }` | `styles.css` | Removes the white border; sets the font |
| `.landing` `background: #0e3441` | `app.css` | Fills the window with dark teal |
| `.landing` `color: white` | `app.css` | Text is white unless a rule says otherwise |
| `.landing` `min-height: 100vh` | `app.css` | The teal is at least as tall as the window |
| `.landing` `text-align: center` | `app.css` | Text, list and button are centered |
| `.landing` `padding-top: 80px` | `app.css` | Starts the content lower than the top edge |
| `.landing` `box-sizing: border-box` | `app.css` | The padding is counted inside the 100vh height: no scroll bar |
| `.landing h1` `font-size: 48px; color: #e3f5ed` | `app.css` | A large mint title |
| `.landing p` `color: #bcd6da` | `app.css` | Paragraphs are pale teal |
| `.landing ul` `list-style: none; padding: 0` | `app.css` | No bullets, no left shift |
| `.landing li` `margin-bottom: 8px` | `app.css` | A little space between list lines |
| `.landing button` `background: #15965f; color: white; border: none; padding: 12px 24px` | `app.css` | A green button with white text and room around it |
| `.landing a` `color: #e3f5ed` | `app.css` | A link that is readable on teal |

## Unchanged from yesterday
This is Day 01: everything is new.
