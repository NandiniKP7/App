# Day 03: Text from Code: Walkthrough

> **Open this only after you have tried it yourself** (see `requirements.md`), or if you are stuck for more than 15 minutes.

## Today's project
The same shell, but the hero text now comes from properties of `App` (see `ui.svg`).

## Build it, step by step

### Step 1: Add the properties
Open `src/app/app.ts` and put the seven properties inside the class (finished file below).
**You should see:** nothing changes on screen yet.

### Step 2: Use them in the hero
In `app.html`, replace the hero's title and tagline by `{{ title }}` and `{{ tagline }}`, and add the new lines (finished file below).
**You should see:** the title and tagline unchanged, plus a pill with the date, a welcome line, a track line, and `3 of 76 sessions done`. The new lines look unstyled.

### Step 3: Use the title in the brand
Replace `❖ LearnBuddy` in `.brand` by `{{ title }}`.
**You should see:** no visible change.

### Step 4: Style the pill and badge
Add the new rules at the end of `app.css` (finished file below).
**You should see:** a mint pill with the date, a green uppercase badge `ANGULAR`, a white bold progress line.

### Step 5: Test it
Change `learnerName` to your own first name, save. **You should see:** the welcome line changes without touching `app.html`. Change `title` and see both places change.

## Exercise solutions

### 1. Zero typed words
Data lives in the class (`title`, `tagline`, `learnerName`, `todayLabel`, `selectedTrack`, `sessionsDone`, `sessionsTotal`). Only fixed words stay in the template: `Welcome back,`, `Selected track:`, `of`, `sessions done`, the list and the button label. Changing `title` to `'❖ LearnBuddy Pro'` changes the brand and the hero.

### 2. Sessions left
```html
<p class="left">{{ sessionsTotal - sessionsDone }} sessions left</p>
```
**Why it works:** the expression is calculated each time. A stored `sessionsLeft = 73` would go stale as soon as `sessionsDone` changes.

### 3. Predict the typo
Writing `{{ learnerNam }}` stops the build: the terminal reports that the property does not exist on `App` (templates are type-checked in a new project; check angular.dev "Template type checking" if yours does not stop). Notes (2 lines) go in `notes/day03.md`.

### 4. A string method
```html
<p class="caps">Name in capitals: {{ learnerName.toUpperCase() }} ({{ learnerName.length }} letters)</p>
```
**Why it works:** `toUpperCase()` returns a new string; `length` is a number. For logic used in many places, a method or getter in the class is cleaner (Day 08).

## The finished files

### `src/app/app.ts`
```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  todayLabel = 'Tuesday, 8 December 2026';
  selectedTrack = 'Angular';
  sessionsDone = 3;
  sessionsTotal = 76;
}
```

### `src/app/app.html`
```html
<div class="shell">
  <aside class="sidebar">
    <div class="brand">{{ title }}</div>
    <nav>
      <ul>
        <li>Dashboard</li>
        <li>My Learning</li>
        <li>Calendar</li>
        <li>My Diary</li>
      </ul>
    </nav>
  </aside>

  <main class="main">
    <div class="hero">
      <span class="pill">{{ todayLabel }}</span>
      <h1>{{ title }}</h1>
      <p>{{ tagline }}</p>
      <p class="welcome">Welcome back, <strong>{{ learnerName }}</strong></p>
      <p class="track">Selected track: <span class="badge">{{ selectedTrack }}</span></p>
      <p class="progress-line">{{ sessionsDone }} of {{ sessionsTotal }} sessions done</p>
      <p class="left">{{ sessionsTotal - sessionsDone }} sessions left</p>
      <p class="caps">Name in capitals: {{ learnerName.toUpperCase() }} ({{ learnerName.length }} letters)</p>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>Angular</li>
      </ul>
      <button>Start learning</button>
      <p>Built with <a href="https://angular.dev">Angular</a></p>
    </div>
  </main>
</div>
```

### `src/app/app.css`
```css
.shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  flex-shrink: 0;
  background: #0e3441;
  color: white;
  padding: 24px 16px;
  box-sizing: border-box;
}

.brand {
  font-size: 20px;
  font-weight: bold;
  color: #e3f5ed;
  margin-bottom: 32px;
}

.sidebar ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar li {
  padding: 12px;
  color: #bcd6da;
  border-radius: 6px;
  font-size: 15px;
}

.main {
  flex: 1;
  background: #f4f7f6;
  padding: 32px;
}

.hero {
  background: #0e3441;
  color: white;
  text-align: center;
  padding: 48px 24px;
  border-radius: 16px;
}

.hero h1 {
  font-size: 48px;
  color: #e3f5ed;
}

.hero p {
  color: #bcd6da;
}

.hero ul {
  list-style: none;
  padding: 0;
}

.hero li {
  margin-bottom: 8px;
}

.hero button {
  background: #15965f;
  color: white;
  border: none;
  padding: 12px 24px;
}

.hero a {
  color: #e3f5ed;
}

.pill {
  display: inline-block;
  background: #e3f5ed;
  color: #0e3441;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.badge {
  display: inline-block;
  background: #15965f;
  color: white;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.hero .welcome strong {
  color: white;
}

.hero .progress-line {
  color: white;
  font-weight: bold;
}
```

## Check yourself
- [ ] Screen matches `ui.svg`.
- [ ] `app.html` contains no data text (only fixed words).
- [ ] No errors or warnings.

## Recap
- Properties in the class, `{{ }}` in the template.
- No quotes = property; quotes = literal.
- Expressions in braces: maths and string methods.

## If something breaks
- **Terminal says property does not exist.** Compare the name in `app.html` with `app.ts`, including capitals.
- **`{{ title }}` shows as text.** It is in an attribute or the `.ts` file; interpolation goes in template text.
- **Pill is full width.** Missing `display: inline-block`.
- **`NaN` for sessions left.** A number was typed with quotes.
