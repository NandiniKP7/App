# Day 12: Your Second Component, and Handing It Data (input)

![What we build today](ui.svg)

On Day 04 you cut the sidebar out of `App` and gave it a home. It did not need anything from its parent: the learner name was typed into it twice (Day 05 called that a temporary compromise). Today you cut out a piece that **does** need data from its parent, because there will be five copies and each one shows a different topic. The mechanism is a one-way pipe from parent to child called an **input**.

## What you will learn
**Angular:** `ng generate component topic-card --skip-tests`, parent and child, `input()`, reading an input with `name()`, binding `[name]="..."` from the parent, the child's `imports`.
**HTML:** a component tag is a custom element (`<app-topic-card>`); it is not a built-in element, so the browser treats it as an unknown inline box.
**CSS:** `:host` to style the component's own tag, encapsulation recap: CSS moves with the markup it styles.

---

## Part 1: Parent and child (Angular)

### 1. The picture in words
`App` is the **parent**. It owns the list `topics`. For every topic it writes `<app-topic-card ...>`. Each `TopicCard` is a **child**: it shows one topic and nothing else. The child cannot see the parent's variables (Day 05: every template sees only its own class), so the parent must **hand** the values over.

```
App (owns topics) --[name]="topic.title"--> TopicCard (shows name)
```

### 2. Generating the component
In a second terminal:
```
ng generate component topic-card --skip-tests
```
You get three files: `topic-card.ts`, `topic-card.html`, `topic-card.css` (the same shape as the sidebar). The class is `TopicCard`, the selector is `app-topic-card`. If your CLI placed them in a folder named `topic-card`, change the import path in `app.ts` to match what the terminal printed.

### 3. An input is a property the parent may fill
```ts
import { Component, input } from '@angular/core';

export class TopicCard {
  name = input('');
  status = input('todo');
}
```
`input('')` declares: "this component accepts a value called `name`; until the parent supplies one, it is the empty text `''`". The text in the brackets is the **default**. Notice there is no type written: TypeScript works out that `name` holds text because the default is text (Day 13 adds explicit types).

### 4. Reading an input: call it
An input is not a plain value; it is a small **signal**, a box Angular fills and updates. You open the box by **calling** it with round brackets:
```html
<span class="topic-title">{{ name() }}</span>
```
`name` alone is the box; `name()` is the content. Forget the brackets and the screen shows text that looks like `[Input Signal: ...]` (the exact wording is a detail: check what your version prints). Day 15 explains signals fully; today you only need the habit "inputs are read with `()`".

### 5. Giving a value: the parent binds
In `app.html`:
```html
<app-topic-card [name]="topic.title" [status]="topic.status" />
```
Square brackets: you met them on Day 06 (`[disabled]`). Same rule: the right side is an **expression from the parent's class** (here `topic` from the `@for`); the left side is the name of the input. Compare:
```html
<app-topic-card name="Hello" />        <!-- the plain text Hello -->
<app-topic-card [name]="'Hello'" />    <!-- the expression 'Hello', same result -->
<app-topic-card [name]="Hello" />      <!-- the property Hello of App: probably an error -->
```

### 6. Using a component needs `imports`
Day 04 again: a standalone component lists every tag it uses. Add `TopicCard` to the `imports` array of `App` and add the `import { TopicCard } from './topic-card';` line. Forget it and Angular reports an unknown element.

### 7. What moved, what stayed
Ask of every piece of a row: "does it describe **one topic** or **the list**?"
| Piece | Describes | Lives in |
|---|---|---|
| Checkbox, title, status badge, Start | one topic | `TopicCard` |
| Number chip, `First`/`Last`, zebra | the position in the list | `App` |
Position is a fact about the list. A card could be placed in any list and would not know its place. Keep it out.

### 8. Inputs flow one way
Data goes **down** (parent to child). The child may read `name()` but cannot assign to it: an input is read-only for the child. If the child needs to tell the parent something, that is a different tool (Day 14). Keeping the direction fixed is what makes a screen predictable: when a value is wrong, you look at its owner, the parent.

---

## Part 2: HTML for custom elements

### 9. Unknown tags are inline
`<app-topic-card>` is not an HTML element the browser knows, so it behaves like `<span>`: inline, as wide as its content, ignoring `flex: 1` unless told otherwise. In Angular the component tag is called the **host element**. You decide what kind of box it is, in the component's CSS.

### 10. Where does the `li` belong?
A `ul` may contain `li` items and nothing else directly. So the `li` stays in `App` and the card goes **inside** it. The component tag must not replace the `li`, or the list would contain unknown elements and assistive software would lose the list.

---

## Part 3: CSS that moves

### 11. `:host`
In `topic-card.css`:
```css
:host {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
}
```
`:host` means "the tag that carries this component", `<app-topic-card>`. It becomes the flex row that lays out checkbox, title, badge and button, and `flex: 1` makes it fill the rest of the row after the chip. You used the same trick on the sidebar (Day 04).

### 12. CSS follows its markup
Rules for `.topic-title`, `.status`, `.status-done` and `.start` describe elements that now live in `topic-card.html`. **Move them** to `topic-card.css`. If you leave them in `app.css` they quietly stop working: App's CSS only reaches App's own elements (Day 05). The row's white background, border and zebra stay in `app.css` because the `li` is still App's.

### 13. The screen must not change
This is a **refactor**: same look, new structure. Compare with yesterday's screen. A refactor with a visible difference is a bug in the refactor.

---

## Part 4: Read it piece by piece

The child's whole class:
```ts
export class TopicCard {
  name = input('');
  status = input('todo');
}
```
1. `export class TopicCard`: the class Angular builds one object from for **each** `<app-topic-card>` it meets. Five tags in the template, five separate objects, each with its own `name` and `status`.
2. `name = input('')`: a property that is an input. The `''` is the value before the parent says anything.
3. `status = input('todo')`: the default `'todo'` means "if the parent forgets to say, treat the topic as not started".

The parent's tag:
```html
<app-topic-card [name]="topic.title" [status]="topic.status" />
```
1. `app-topic-card`: the selector from the child's `@Component`.
2. `[name]`: the **name of the child's input**, not a variable of the parent.
3. `"topic.title"`: an expression evaluated in the **parent**, where `topic` exists.
4. `/>`: a component without content can be written self-closing, as `<app-sidebar />` on Day 04.

### 14. What the browser really contains
Open the Elements panel. You will find `<app-topic-card _ngcontent-...>` and inside it `<input>`, `<span>`, `<button>` carrying a different marker attribute (`_ngcontent-...` with another suffix). That is Day 05's encapsulation again: the markers decide which stylesheet may touch which element. Seeing the marker change at the card boundary is the proof that the split is real.

### 15. A QE way to think about it
A component with inputs is a **function** with parameters: `renderRow(name, status)`. The same input always produces the same output, which makes it easy to test: you will list its states in exercise 4 without clicking through the whole app. Components that read from many places are the ones that are hard to test; that is the real reason to give the card only two inputs.

## Common problems
- **Terminal: `'app-topic-card' is not a known element`.** `TopicCard` is missing from `imports` in `app.ts`.
- **Terminal: can't bind to `name` since it isn't a known property.** The input is misspelled in the parent or missing in the child.
- **Titles blank, checkboxes labelled only `Select`.** The binding is missing or the child reads `name` without brackets.
- **Text like `[Input Signal: ...]` on screen.** You wrote `name` instead of `name()`.
- **Badges lost their colours.** The `.status-*` rules are still in `app.css`.
- **The row looks squashed.** `:host` has no `display: flex`.

## Recap
- A child gets data from its parent through `input()`; the parent binds it with `[name]="..."`.
- Read an input with `()`.
- Split by asking: describes one item, or the list? The first moves, the second stays.
- CSS, markup and data move together; `:host` styles the component tag itself.

## Next
Open `requirements.md`.
