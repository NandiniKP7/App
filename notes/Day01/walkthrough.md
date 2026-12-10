# Day 01: Create the App: Walkthrough

> **Open this only after you have tried the project yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
A full-window dark teal screen with the centered title `❖ LearnBuddy` and the tagline `Learn · Practice · Improve`. Steps 1-8 build the **core**. The section "Exercise solutions" after Step 8 finishes the screen shown in `ui.svg` (see also `ui-breakdown.md`).

## Build it, step by step

### Step 1: Check the tools
**Type this** in a terminal:
```
node -v
npm -v
ng version
```
**You should see:** a Node version `v20.19` or higher, an npm version, and an Angular CLI version. If `ng version` fails, run `npm install -g @angular/cli`, then run it again.

### Step 2: Create the project
**Type this** in the folder where you keep your projects:
```
ng new learnbuddy --skip-tests
```
Answer: stylesheet `CSS`, SSR `No`, zoneless `No`, AI tools `None`. Press Enter for everything else. Then:
```
cd learnbuddy
```
**You should see:** many lines about files being created and packages installed, ending without errors. Open the folder `learnbuddy` in your code editor.

### Step 3: Run it
**Type this:**
```
ng serve
```
**You should see:** a line `Local: http://localhost:4200/`. Open it in the browser: the CLI's welcome page appears. Leave this terminal running and do the next steps in your editor.

### Step 4: The global CSS
Open `src/styles.css`. It is empty or has a comment. Replace everything with:
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
```
**You should see:** no visible change yet (the welcome page may shift 8px to the left edge).

### Step 5: The HTML
Open `src/app/app.html`. It holds a long welcome page. Select all and replace it with:
```html
<div class="landing">
  <h1>❖ LearnBuddy</h1>
  <p>Learn · Practice · Improve</p>
</div>
```
**You should see:** the browser reloads and shows plain black text on a white page, at the left edge: the bold title `❖ LearnBuddy`, and under it `Learn · Practice · Improve`. The terminal may print a warning that `RouterOutlet` is not used. Step 7 fixes it.

### Step 6: The component CSS
Open `src/app/app.css` (it is empty). Type:
```css
.landing {
  background: #0e3441;
  color: white;
  min-height: 100vh;
  text-align: center;
  padding-top: 120px;
  box-sizing: border-box;
}

.landing p {
  color: #bcd6da;
}
```
**You should see:** the window turns dark teal with no white border. The title is white and centered, about 120px (plus the heading's own top margin) below the top edge. The tagline is centered and paler. No scroll bar.

### Step 7: Clean up `app.ts`
Open `src/app/app.ts`. The CLI's version is:
```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('learnbuddy');
}
```
Delete the `RouterOutlet` import line, the `RouterOutlet` inside `imports`, the `title` line, and `signal` from the first line. The result:
```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
```
**You should see:** the page does not change, and the terminal warning is gone.

### Step 8: Try the tools
- Change `120px` to `40px`, save, and watch the title move up. Change it back to `120px`.
- Press `F12` in the browser, open the Elements tab and find `<app-root>` with your `<div class="landing">` inside it.

## Exercise solutions (open only after you tried each exercise)

The four exercises are **required** and stay in your app. Each solution says what to write and **why it works**.

### Exercise 1: The eye needs somewhere to land
In `app.css`, change one number in `.landing` and add a rule:
```css
.landing {
  /* ...same as before, but: */
  padding-top: 80px;
}

.landing h1 {
  font-size: 48px;
  color: #e3f5ed;
}
```
**Why it works**
- The tagline is 16px (the browser's default for paragraphs). 48px is 3 times that. Check in DevTools, Computed tab.
- The gap above the title is `padding-top` (80px) **plus** the heading's own top margin. The browser gives an `h1` a top margin of 0.67 times its font size: 0.67 x 48px is about 32px. 80 + 32 = about 112px. Your range was 100-120px.
- Why not put `font-size` on `.landing`? Text size is **inherited**. The tagline has no size of its own, so it would grow to 48px as well. A rule on `.landing h1` targets only the title.

### Exercise 2: What does LearnBuddy teach?
In `app.html`, add this as the last child of `<div class="landing">` for now:
```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>Angular</li>
</ul>
```
In `app.css`:
```css
.landing ul {
  list-style: none;
  padding: 0;
}

.landing li {
  margin-bottom: 8px;
}
```
**Why it works**
- With no CSS you see bullets, and the text sits slightly right of center. In DevTools the `ul` shows `list-style: disc` and `padding-left: 40px` from the **user agent stylesheet** (the browser's defaults).
- `list-style: none` removes the bullets. `padding: 0` removes the 40px left space, which was pushing the centered text off-center.
- `margin-bottom: 8px` on each `li` gives the small gap between lines.

### Exercise 3: What should the visitor do next?
In `app.html`, after the `</ul>`:
```html
<button>Start learning</button>
```
In `app.css`:
```css
.landing button {
  background: #15965f;
  color: white;
  border: none;
  padding: 12px 24px;
}
```
**Why it works**
- A `button` has its **own** built-in text color (dark). It does not inherit white from `.landing`. So without `color: white` the text would be dark on green. In DevTools, select the button and read "user agent stylesheet" next to `color`.
- It is centered because a button is **inline** (it sits in a line, like text), and `text-align: center` on the parent centers inline things.
- `border: none` removes the default grey border. `padding: 12px 24px` gives 12px above and below and 24px left and right.

### Exercise 4: What is it built with?
In `app.html`, after the button, still inside `<div class="landing">`:
```html
<p>Built with <a href="https://angular.dev">Angular</a></p>
```
In `app.css`:
```css
.landing a {
  color: #e3f5ed;
}
```
**Why it works**
- `a` is the link element and `href` holds the address. Only the word between `<a ...>` and `</a>` is clickable.
- A link is blue (`#0000EE`) by default. On dark teal that is hard to read. The rule `.landing p` colors the `p`, but the `a` inside it has its own built-in color, so it stays blue until you set it.
- The underline stays (a default), so it still looks like a link. `Built with` is pale teal from the `.landing p` rule.

### The finished files after all four exercises

`src/app/app.html`:
```html
<div class="landing">
  <h1>❖ LearnBuddy</h1>
  <p>Learn · Practice · Improve</p>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>Angular</li>
  </ul>
  <button>Start learning</button>
  <p>Built with <a href="https://angular.dev">Angular</a></p>
</div>
```

`src/app/app.css`:
```css
.landing {
  background: #0e3441;
  color: white;
  min-height: 100vh;
  text-align: center;
  padding-top: 80px;
  box-sizing: border-box;
}

.landing h1 {
  font-size: 48px;
  color: #e3f5ed;
}

.landing p {
  color: #bcd6da;
}

.landing ul {
  list-style: none;
  padding: 0;
}

.landing li {
  margin-bottom: 8px;
}

.landing button {
  background: #15965f;
  color: white;
  border: none;
  padding: 12px 24px;
}

.landing a {
  color: #e3f5ed;
}
```

`src/styles.css` and `src/app/app.ts` are unchanged from Steps 4 and 7.

## Check yourself
- [ ] After the core (Steps 1-8): dark teal, no white border, no scroll bar, centered title and tagline.
- [ ] After the four exercises: the screen matches `ui.svg`.
- [ ] Your files behave like the code above. They do not need to match it character for character.
- [ ] The terminal and the browser console show no errors or warnings.

## Recap
- `ng new` creates the project; `ng serve` runs it and reloads on save.
- `app.html` is the content, `app.css` the look, `app.ts` the link between them; `styles.css` is global.
- HTML elements nest; CSS rules are `selector { property: value; }`.

## If something breaks
- **The browser still shows the CLI welcome page.** You did not save `app.html`, or the terminal shows a red error. Fix the error and save.
- **A white border around the teal.** `body { margin: 0; }` is missing or `styles.css` was not saved.
- **A scroll bar appears.** `box-sizing: border-box;` is missing in `.landing`.
- **The tagline is white instead of pale.** The rule `.landing p` is missing or has a typo (`.landing p` needs a space and no comma).
- **Nothing is styled.** Check the dot in `.landing`, and that `class="landing"` has the same spelling in `app.html`.
- **`NG` error in the terminal after step 7.** A comma or bracket was deleted by mistake: compare `app.ts` with the code above.
- **`Port 4200 is already in use`.** Stop the other `ng serve` with `Ctrl+C`, or answer `y` to use another port.
