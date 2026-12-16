# Day 06: Make the Screen React to Data

## What you build today
A "My Learning" section under the hero. It has two cards, and each card has a progress bar, a percent line and a button.

## Why today matters
Until now your numbers and words only **appeared** on screen. Today they **control** the screen:
- A number decides how wide a bar is.
- A number decides whether a button works.
- A name decides which card is highlighted.

Change one value in `app.ts` and the whole screen follows. You never touch the HTML or CSS again. That is the point of Angular.

The two cards are written out twice on purpose. Day 13 removes the repetition.

---

## Words you need (read this first)

| Word | Meaning |
|---|---|
| **Property** | A named value inside your class, like `angularProgress = 40`. |
| **Method** | A small named action inside your class, like a calculator button. It takes a value and gives one back. |
| **Expression** | A tiny piece of code that produces one value, like `angularProgress >= 100`. It is only a calculation, never a full instruction. |
| **Boolean** | A value that is only `true` or `false`, with no quotes. |
| **Binding** | Connecting something on the screen to a value in your class. |
| **Ternary** | A one-line choice between two things. Explained in section 6. |
| **Pseudo-class** | A CSS state, like `:hover`. Explained in Part 2. |

---

# Part 1: Angular

## 1. Where every value comes from
Every value in your template comes from your class (`app.ts`). Nowhere else.

```ts
export class App {
  angularProgress = 40;   // a number, no quotes
  isDone = false;         // true or false, no quotes
}
```

`isDone` is an ordinary property, the same kind as `title` from Day 03. Its value is `true` or `false`.

## 2. What square brackets do
Compare these two lines:

```html
<p>{{ angularProgress }}</p>
<div [style.width.%]="angularProgress"></div>
```

- `{{ }}` **shows** a value as text.
- `[ ]` **uses** a value to set something on an element, such as its width, its disabled state or a class.

When you see brackets, read the quotes as: *"this is a name from my class, not plain words."*

## 3. Switch a button on or off

**Why?** The TypeScript card is at 100% (finished), so its button must be blocked. The Angular card is at 40%, so its button must work. The screen has to decide this from the data.

```html
<button [disabled]="isDone">Continue</button>
```

If `isDone` is `true`, the button is blocked. If it's `false`, the button works.

**The trap: a plain `disabled` is always on.**

```html
<button disabled>Continue</button>           <!-- always blocked -->
<button disabled="false">Continue</button>   <!-- still blocked -->
<button [disabled]="false">Continue</button> <!-- works -->
```

Picture a "Do not disturb" sign on a hotel door. If the sign is hanging, nobody enters, whatever is written under it. The browser only checks whether the word `disabled` is there, not what you wrote after it. Brackets let Angular hang the sign up or take it down for you.

**Rule:** if the button's state depends on data, use `[disabled]`.

## 4. Set a bar width from a number

**Why?** A progress bar has two boxes:
- the **outer box** is the whole bar, always 100%
- the **inner box** is the green part, and its width is the progress

The green part must be as wide as the number. If the width were typed in CSS, every card would show the same width forever.

```html
<div class="bar-fill" [style.width.%]="angularProgress"></div>
```

- `style.width` means "set the CSS width".
- The `.%` at the end means "in percent".
- 40 in the class gives a 40% wide green part. Change it to 70 and the bar grows, with no CSS edit.

Think of a fuel gauge. The needle isn't painted at one spot. It moves with the fuel. This line is the wire between the number and the needle.

**Both apply.** The `class="bar-fill"` still brings your CSS (height, color). The bracket line adds only the width on top of it. They don't replace each other.

## 5. Turn a class on or off

**Why?** One card is "selected", and it gets a green border. Which one depends on the data, so the class must turn on and off by itself.

```html
<div class="card" [class.selected]="selectedTrack === 'Angular'"></div>
```

- `selectedTrack === 'Angular'` is a question: *is the selected track exactly Angular?* The answer is `true` or `false`. (`===` means "is equal to".)
- If `true`, the class `selected` is added. If `false`, it's removed.
- `class="card"` stays either way.

Think of a name tag that appears only on the person who is selected.

## 6. Choose between two texts

**Why?** The button should say `Continue` when work remains, and `Completed` when done.

```html
{{ angularProgress >= 100 ? 'Completed' : 'Continue' }}
```

Read it as three parts:
1. the question: `angularProgress >= 100`
2. what to show if yes: `'Completed'`
3. what to show if no: `'Continue'`

`? :` is the **ternary**. It means "if this, then that, otherwise the other".

## 7. When the template can't do the maths: write a method

**Why?** The numbers might be bad data: 130 or -5. A bar can't be 130% wide, and a percent line can't say `-5%`. You need to keep a number between 0 and 100. That needs `Math`, and **the template can't use `Math`**. It's a small notepad, not a full toolbox.

So you write a method in the class, and the template calls it:

```ts
limit(value: number): number {
  return Math.max(0, Math.min(100, value));
}
```
- `Math.min(100, value)`: if the number is over 100, use 100.
- `Math.max(0, ...)`: if the number is under 0, use 0.

```html
<div [style.width.%]="limit(angularProgress)"></div>
<p>{{ limit(angularProgress) }}% complete</p>
```

Use the method everywhere that reads the raw number: the bar, the text and the button. If you forget one place, that place still shows the bad number.

If the same rule decides two things (`Completed` text and the disabled button), write the rule once as a method and use it twice. Then a change never has to be made in two places.

A method called from a template runs again and again, so keep it small.

## 8. The five tools in one table

| You want | You write | The value comes from |
|---|---|---|
| Show text | `{{ angularProgress }}` | a property |
| Block or unblock a button | `[disabled]="isDone"` | a true/false value |
| Set a width in percent | `[style.width.%]="angularProgress"` | a number |
| Add a class only when true | `[class.selected]="selectedTrack === 'Angular'"` | a comparison |
| Pick one of two texts | `{{ isDone ? 'Completed' : 'Continue' }}` | a true/false value |

---

# Part 2: HTML and CSS

## 9. The HTML structure
```
section
 ├─ h2                  the section heading
 └─ div.cards           holds the two cards (becomes a row in CSS)
     ├─ div.card        card 1
     │   ├─ h3          card title
     │   ├─ div.bar     outer box
     │   │   └─ div.bar-fill   inner box, its width comes from the number
     │   ├─ p           the percent line
     │   └─ button
     └─ div.card        card 2, the same parts again
```

- `section` groups a part of the page that has its own heading.
- Your hero's title is an `h1`, so the section heading is an `h2`, and each card title is an `h3`. Choose heading levels for the page outline, not for how big they look. Size is CSS.
- `div.cards` exists only so CSS has one box to turn into a row.

## 10. The bar: a box inside a box
```css
.bar      { height: 10px; background: #e3f5ed; border-radius: 999px; overflow: hidden; }
.bar-fill { height: 100%; background: #15965f; }
```
- The outer box gives the pale track and the rounded shape.
- The inner box is the green part. Its width comes from Angular, so it has no width in CSS.
- `overflow: hidden` cuts off anything that sticks out. Even a too-wide fill can't break the rounded ends.

## 11. The cards in a row
```css
.cards { display: flex; gap: 16px; margin-top: 16px; }
.card  { flex: 1; background: white; border: 2px solid #d9e3e5; border-radius: 12px; padding: 20px; }
.card.selected { border-color: #15965f; }
```
- `display: flex` on the parent puts the cards side by side. `flex: 1` makes them equal widths. `gap` is the space between them (Day 02).
- **Every card has the same 2px border.** Selection changes only the **color**. If only the selected card had a thicker border, it would grow and push things. This is the same lesson as Day 05's moving text.
- `.card.selected` has no space between the names: it means "a card that also has the class selected".

## 12. The disabled button look
```css
.card button:disabled { background: #9bb8b0; cursor: not-allowed; }
```
`:disabled` is a **pseudo-class**: a CSS rule that applies only while the element is in a certain state, like `:hover` applies only while the mouse is over it. Here the state is "this button is blocked".

---

# One complete example: a book shelf

This is **not** your cards. Read it, then build yours in the same pattern. To try it, put the three files in a test project.

`app.ts`
```ts
export class App {
  selectedShelf = 'Novels';
  novelsRead = 40;
  comicsRead = 130;      // too big on purpose

  // keeps any number between 0 and 100
  limit(value: number): number {
    return Math.max(0, Math.min(100, value));
  }

  // one rule, used twice: for the button text and for disabled
  isFinished(value: number): boolean {
    return this.limit(value) >= 100;
  }
}
```

`app.html`
```html
<section>
  <h2>My Books</h2>
  <div class="tiles">

    <div class="tile" [class.picked]="selectedShelf === 'Novels'">
      <h3>Novels</h3>
      <div class="track">
        <div class="fill" [style.width.%]="limit(novelsRead)"></div>
      </div>
      <p>{{ limit(novelsRead) }}% read</p>
      <button [disabled]="isFinished(novelsRead)">
        {{ isFinished(novelsRead) ? 'Finished' : 'Keep reading' }}
      </button>
    </div>

    <div class="tile" [class.picked]="selectedShelf === 'Comics'">
      <h3>Comics</h3>
      <div class="track">
        <div class="fill" [style.width.%]="limit(comicsRead)"></div>
      </div>
      <p>{{ limit(comicsRead) }}% read</p>
      <button [disabled]="isFinished(comicsRead)">
        {{ isFinished(comicsRead) ? 'Finished' : 'Keep reading' }}
      </button>
    </div>

  </div>
</section>
```

`app.css`
```css
.tiles { display: flex; gap: 16px; margin-top: 16px; }
.tile { flex: 1; background: white; border: 2px solid #d9e3e5; border-radius: 12px; padding: 20px; }
.tile.picked { border-color: #15965f; }
.track { height: 10px; background: #e3f5ed; border-radius: 999px; overflow: hidden; }
.fill { height: 100%; background: #15965f; }
.tile button:disabled { background: #9bb8b0; cursor: not-allowed; }
```

**What each part does**

| Line | Purpose |
|---|---|
| `[class.picked]="selectedShelf === 'Novels'"` | highlights the selected card |
| `[style.width.%]="limit(novelsRead)"` | makes the green part as wide as the (safe) number |
| `{{ limit(novelsRead) }}% read` | shows the safe number, never 130 |
| `[disabled]="isFinished(novelsRead)"` | blocks the button only when finished |
| `{{ isFinished(...) ? 'Finished' : 'Keep reading' }}` | picks the button text from the same rule |
| `.track` plus `overflow: hidden` | the outer box that clips the fill |
| `.tile` same border on every card | stops cards changing size when selected |

**Try it**
- Novels at 40: the bar is 40% and the button works.
- Comics at 130: the bar is full, the text says `100% read`, the button says `Finished` and is blocked.
- Set `selectedShelf = 'Comics'`: the green border moves to the other card.

---

## Build your cards in small steps
1. **Data:** add your two numbers to `app.ts`. Check the terminal.
2. **Structure:** add the section, heading and one card to `app.html`, without any brackets yet. Check the screen.
3. **Bar and text:** add the brackets for the width and the percent line.
4. **Button:** add `[disabled]`.
5. **Second card:** copy the first and change the names.
6. **CSS:** the row, the card, the bar and the disabled button.

Do one step at a time. Look at the screen after each.

---

## Common problems
- **The button stays blocked when it shouldn't.** You wrote `disabled="..."` without brackets.
- **The bar doesn't move.** `[style.width.%]` is missing the `.%`, or the outer bar has no width.
- **Terminal error about `Math` or a property.** The template can't see `Math`. Call a method of the class.
- **The bar sticks out of its box.** `overflow: hidden` is missing on the outer box.
- **The cards stack vertically.** `display: flex` is on the wrong element. It belongs on the row that holds the cards.
- **A card grows when selected.** Only the selected card has a border. Give every card the same border.

## Recap
- Every value in the template comes from your class.
- `{{ }}` shows a value. `[ ]` uses a value to control an element.
- A plain `disabled` is always on. Use `[disabled]` when data decides.
- `[style.width.%]` connects a number to a bar. `[class.name]` turns a class on or off.
- Anything that needs `Math` goes in a method of the class.

## Next
Open `requirements.md`.
