# Day 14: The Card Talks Back (output)

![What we build today](ui.svg)

Data now flows **down**: `App` hands names and statuses to each card. But a card has buttons. When the learner presses `Complete` on one card, who finds out? Not the parent, unless the card tells it. Today you teach the card to **send a message up**, and you let `App` listen. The rule for the rest of the course is two short sentences: *inputs down, events up*.

## What you will learn
**Angular:** `output<T>()`, `.emit(value)`, listening with `(started)="..."`, `$event` as the payload, typed payloads, naming events.
**HTML:** several buttons in one row, accessible names for repeated buttons (`aria-label`).
**CSS:** primary and secondary buttons, equal heights with borders, `:focus-visible`.

---

## Part 1: Events up (Angular)

### 1. Two directions
```
App  --[name]="..." (input)-->  TopicCard
App  <--(started)="..." (output)--  TopicCard
```
An **input** carries data down. An **output** carries "something happened" up. The card never reaches into `App`; it only **announces**, and whoever owns the data decides what to do.

> QE comparison: an output is like an event your test listens for (`page.on('response', ...)`): the page does not know who is listening.

### 2. Declaring an output
```ts
import { output } from '@angular/core';

started = output<number>();
```
`output<number>()` creates an **emitter**. `<number>` is the type of the **payload** (the data sent with the announcement). For "something happened, no data" write `output()` with no type.

### 3. Announcing
```ts
this.started.emit(this.topicId());
```
or directly in the template:
```html
<button type="button" (click)="started.emit(topicId())">Start</button>
```
`emit(value)` sends the value to every listener. If nobody listens, nothing happens and there is no error (exercise 4).

### 4. Listening in the parent
Same round-bracket syntax as a DOM event (Day 08):
```html
<app-topic-card ... (started)="logAction('Started', $event)" />
```
Here `$event` is **the emitted value**, the topic id (a number). On Day 08 `$event` was the browser's event object; for a component output it is whatever the child passed to `emit`. Same word, different content: always ask "whose event is this?".

### 5. Why the card needs `topicId`
The card cannot tell the parent *which* topic unless it knows its own id, so the parent also gives it one: `topicId = input.required<number>()`. (There is another design where the parent adds the id itself, in exercise 3.) The input is called `topicId` rather than `id` because `id` is already a built-in HTML attribute on every element.

### 6. The parent decides
Today the handler only **writes a line**: `Last action: Completed: Property binding`. The card does not change its own badge. If it did, the card would show `Done` while the array in `App` still says `todo`: the screen would lie (Day 08's tile that lies, again). Changing the status is a job for the owner of the data. You wire that up on Day 16, after you meet signals.

### 7. Naming outputs
Name an output for what **happened**, in the past tense: `started`, `completed`, `reviewed`. Avoid names of built-in DOM events such as `click`: a parent writing `(click)` could be listening to the element's own click as well as your output. Angular's guidance on this is on angular.dev (check the output naming advice).

### 8. Typed payloads protect you
`started.emit('4')` is a **build error**: the emitter expects a number. The compiler checks both ends: the card cannot send the wrong thing and the parent's `$event` is known to be a number, so `logAction('Started', $event)` type-checks.

### 9. Sorting the buttons
Not every card offers every button: done topics offer `Review`; the others offer `Start` and `Complete`. The same `@if ... @else` you used on Day 10 picks the set. Three outputs, one per meaning, keep the parent's listeners simple.

---

## Part 2: HTML for repeated buttons

### 10. Five `Start` buttons sound identical
A screen reader user can list all buttons on a page: "Start, Start, Start, Complete, Complete..." tells them nothing. Give each an accessible name that includes the topic:
```html
<button type="button" class="start" [attr.aria-label]="'Start ' + name()" (click)="...">Start</button>
```
The visible word `Start` is still the beginning of the name (it should be, so voice-control users can say "click Start").

### 11. `type="button"`
You wrote it on Day 08. It stays: without it a button may submit a form (Day 36).

---

## Part 3: CSS you add

### 12. Primary and secondary
Filled green = the main action (`Start`); white with a green border = secondary (`Complete`, `Review`):
```css
.complete, .review {
  background: #ffffff; color: #15965f;
  border: 2px solid #15965f; border-radius: 6px;
  padding: 6px 14px; font-weight: bold; cursor: pointer;
}
```
A border adds to the box (Day 02), so the outlined button gets **smaller padding** (6px instead of 8px) to end up the same height as the filled one. Measure both in DevTools.

### 13. Focus ring
```css
.start:focus-visible, .complete:focus-visible, .review:focus-visible {
  outline: 3px solid #0e3441; outline-offset: 2px;
}
```
Press Tab and watch the ring move. A selector list (commas) applies one rule to several selectors.

---

## Part 4: Read the loop piece by piece
1. The learner presses `Complete` on the card of topic 4.
2. The template of the card runs `completed.emit(topicId())`; `topicId()` is `4`.
3. Angular delivers `4` to every listener of `(completed)` on that card.
4. In `App`, `(completed)="logAction('Completed', $event)"` runs `logAction('Completed', 4)`.
5. `logAction` finds the topic with id 4 and sets the text `Last action: Completed: Your first extra component`.
6. Angular re-checks the screen; the line shows the new text.

Draw this as five boxes and arrows on paper. The arrow from the card to `App` is the **only** new arrow today.

### 14. `find` in `logAction`
```ts
const topic = this.topics.find((t) => t.id === id);
```
`find` walks the array and returns the first topic whose id matches, or `undefined` if none. That is why the next line checks `topic ? topic.title : 'unknown topic ' + id`: the app should say something sensible even when the topic is gone.

---

## Part 5: Seeing events happen

Events leave no trace on screen unless you make one. Three ways to watch:

1. **Console.** Temporarily add `console.log('started', id)` as the first line of a handler, press the button, open the browser console (`F12`, tab Console). Read the value. Remove the line when you are done.
2. **Breakpoint.** In DevTools open Sources, find your `app.ts` (under the webpack or localhost entry), click the line number inside `logAction`. Press the button; the page freezes at that line and the right-hand panel shows `id` and `this.topics`. Resume with the play button.
3. **The listener table.** Write down every arrow in code:

| Arrow | Code in the card | Code in `App` |
|---|---|---|
| Press Start | `(click)="started.emit(topicId())"` | `(started)="logAction('Started', $event)"` |
| Press Complete | `(click)="completed.emit(topicId())"` | `(completed)="logAction('Completed', $event)"` |
| Press Review | `(click)="reviewed.emit(topicId())"` | `(reviewed)="logAction('Reviewed', $event)"` |

If a press does nothing, walk the table left to right: does the button call `emit`? does the parent listen on the **same name**? does the handler exist?

### 15. Why not one `(click)` on the whole row?
You could listen to clicks on the list and work out which button was pressed from the DOM. That is how some older pages worked and it is fragile: it depends on class names and element order. With outputs, each press has a **name** and a **typed payload**, and the compiler checks both ends.

## Common problems
- **Pressing a button does nothing.** No listener in the parent, or the output name differs between the two files. No error appears.
- **The log shows `[object MouseEvent]` or a strange value.** You passed `$event` from the wrong place (a plain DOM `(click)`).
- **Terminal: argument of type `string` is not assignable to `number`.** The payload type is a number.
- **Terminal: required input `topicId` is missing.** The parent forgot `[topicId]="topic.id"`.
- **`Start` and `Complete` have different heights.** The border was not compensated in the padding.

## Recap
- Inputs down, events up.
- `output<T>()` declares, `.emit(value)` announces, `(name)="handler($event)"` listens.
- `$event` of an output is the payload.
- The owner of the data decides what an event means.

## Next
Open `requirements.md`.
