# Day 15 notes

## Ex 1: Forget the brackets
(a) `{{ selectedId }}` without brackets
- Predicted: it shows selectedId on the UI.
- Happened: the screen showed `Selected: [Signal (selectedId): 1]`, the box, not the value.

(b) `topic.id === selectedId` without brackets
- Predicted: compiler error, because I saw the same thing in Ex 2.
- Happened: compiler error.

Lesson: round brackets open the box.

## Ex 2: From property to signal (selectedTrack)
- Places changed: 6 (4 reads: hero, two `[class.selected]`, the "Selected:" line; 2 writes: selectTrack, reset), plus the declaration.
- Compiler showed me: the 2 writes (`=` instead of `.set`).
- Reads I would have missed without checking: the missing `()` on the two class checks and the "Selected:" line.
