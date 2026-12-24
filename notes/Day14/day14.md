# Day 14: The card talks back

## Ex 1: Whose `$event`?
- On the card's `(started)`: `$event` holds the id that the card passed to `emit` (a number).
  The card sends it: `started.emit(topicId())`. The parent's method receives it as `id`.
- On a plain button's `(click)`: `$event` is the browser's mouse event (an object).
- The place decides what is inside: for a component output it is the emitted value, for a DOM event it is the browser's event.
- The app shows titles, not ids, because the parent's method looks the id up in `topicsList`.

## Ex 2: Who may change the badge?
If the card remembered "I am done" on its own, Clear list then Restore list would lose it: Restore builds new cards from the array, and the array still says `todo`.

Three ways the badge could change:
1. The card keeps its own `done` flag: two sources of truth. Clear then Restore loses it.
2. The card assigns a new value to its `status` input: not allowed, an input is read-only for the child.
3. The card announces, `App` changes the topic's data, and the new status flows down again: one source of truth.

I would build 3 (the data change arrives on Day 16).
