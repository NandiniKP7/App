# Day 11: Where Am I in the Loop? (loop variables)

![What we build today](ui.svg)

Yesterday `@for` repeated one block for every topic. Today the block learns **where it is** in the repetition: "I am row 3 of 5", "I am the first row", "I am an even row". Angular hands you this for free inside every `@for`, in a handful of read-only values that start with a dollar sign.

## What you will learn
**Angular:** `$index`, `$count`, `$first`, `$last`, `$even`, `$odd`; the `let name = $index` alias syntax; `@else if`; `[attr.title]`.
**HTML:** a list used as numbered rows, the `title` attribute, why `ul` and `ol` differ.
**CSS:** a round number chip (`border-radius: 50%`, `inline-flex`), zebra stripes with a class, `flex-shrink: 0`, `:nth-child` as the CSS-only alternative.

---

## Part 1: Loop variables (Angular)

### 1. The block knows its position
Inside `@for`, Angular makes six extra values available. They exist **only inside the block**, like a variable declared inside a loop body in TypeScript.

| Value | Meaning | For five topics |
|---|---|---|
| `$index` | position, **counting from 0** | 0, 1, 2, 3, 4 |
| `$count` | how many items in the list | 5 on every row |
| `$first` | `true` on the first row only | true, false, false, false, false |
| `$last` | `true` on the last row only | false, false, false, false, true |
| `$even` | `true` when `$index` is even | true, false, true, false, true |
| `$odd` | `true` when `$index` is odd | false, true, false, true, false |

> QE comparison: it is the loop counter `i` in `for (let i = 0; ...)`, but you never write the loop.

### 2. Zero-based: the first row is "even"
`$index` starts at **0**, so the first row is index 0, and 0 is even. That means `$even` is true for rows 1, 3 and 5 as a human counts them. If you want "row 1" on screen you write `$index + 1`. This is the most common surprise today: **predict** which rows are tinted before you look.

### 3. Naming them with `let`
You cannot use `$index` directly inside every expression (nested loops would clash), so Angular lets you give each value a name you choose, after the `track` part, separated by commas:
```html
@for (topic of topics; track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {
  ...
}
```
Read: "for each topic... and call the position `i`, call `$first` simply `first`..." You only list the ones you use. After that, write `i`, `first`, `even` in the block. (The raw `$index` also works inside a block without `let`, but the named version is clearer and survives nesting.)

### 4. Using them in the template
Show a number:
```html
<span class="num">{{ i + 1 }}</span>
```
Switch a class on for even rows (Day 06 `[class.name]`):
```html
<li class="topic-row" [class.even]="even">
```
Choose between tags with the `@else if` you know from `@if`:
```html
@if (first && last) {
  <span class="tag">Only topic</span>
} @else if (first) {
  <span class="tag">First</span>
} @else if (last) {
  <span class="tag">Last</span>
}
```
The order matters: if the list has **one** item it is both first and last, so the combined case goes **first**. Write two separate `@if` blocks and a one-item list would show two tags.

### 5. A value computed in the template
`[attr.title]="'Topic ' + (i + 1) + ' of ' + count"` builds the text `Topic 3 of 5`. Browsers show a `title` attribute as a small tooltip when the mouse rests on the element. (`title` is an attribute here, so `[attr.title]` from Day 07 is the safe binding.)

### 6. Outside the block they do not exist
`{{ $count }}` written **above** the list is an error: the value belongs to the loop body. To show "5 topics" above the list use what the class already has, `topics.length`. The terminal will tell you the property does not exist on `App`.

### 7. Position or identity?
`$index + 1` is the **place in the list**: it changes when you press `Reverse order`. `topic.id` is the **topic's own number**: it travels with the topic. Neither is wrong; they answer different questions ("how far down am I" versus "which topic is this"). Decide which one the screen means, and never mix them.

### 8. Do you even need `$even`?
CSS can stripe rows by itself:
```css
.topic-row:nth-child(even) { background: #eef6f4; }
```
`:nth-child(even)` counts from **1** (so it tints rows 2 and 4, the opposite of `$even`). Use CSS when the pattern is purely visual; use `$even` when the **same fact** is needed in the template (a different tag text, a different element). Today we use `$even` because we want to see the loop variable at work.

---

## Part 2: HTML for numbered rows

### 9. `ul` or `ol`?
`ol` is an **ordered list**: order matters, so browsers can number the items automatically. `ul` is an **unordered list**: order carries no meaning. A to-do list in priority order is arguably an `ol`. We keep `ul` plus our own number chips because the number is part of the design (a dark circle) and because we want to practise `$index`. In a real project, ask "does a screen reader user need to hear that this is an ordered list?"

### 10. Tooltips are not for important information
A `title` tooltip does not appear on touch screens and is not reliably read by assistive software. Use it for "nice to have" extras only. Anything the learner must know belongs in visible text.

---

## Part 3: CSS you add

### 11. A round chip
```css
.num {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #0e3441;
  color: #e3f5ed;
  font-size: 13px;
  font-weight: bold;
}
```
- `border-radius: 50%` of a square makes a circle (the pill used `999px` on a wide box).
- `inline-flex` makes the chip a flex container (so `align-items` and `justify-content` can centre the digit) that still sits in a line like text.
- `flex-shrink: 0` forbids the row from squeezing the chip when the title is long (Day 02).

### 12. Zebra class and tag
```css
.topic-row.even { background: #eef6f4; }
```
Two classes joined with no space mean "an element that has **both**". This is more specific than `.topic-row` alone, so it wins regardless of the order in the file.
```css
.tag { font-size: 11px; letter-spacing: 1px; text-transform: uppercase;
       border: 1px solid #d9e3e5; border-radius: 4px; padding: 2px 6px; }
```
A small outlined label. Colour is never the only signal: the tag has words.

---

## Part 4: Read one row piece by piece
```html
@for (topic of topics; track topic.id; let i = $index, first = $first, last = $last, even = $even, count = $count) {
  <li class="topic-row" [class.even]="even">
    <span class="num" [attr.title]="'Topic ' + (i + 1) + ' of ' + count">{{ i + 1 }}</span>
    ...
  </li>
}
```
1. `topic of topics`: the current item is called `topic`, taken from `topics`.
2. `track topic.id`: row identity is the topic's id (Day 10).
3. `let i = $index, ...`: names for the loop values; nothing is calculated yet.
4. `[class.even]="even"`: add the class `even` to the `li` when `even` is true.
5. `{{ i + 1 }}`: print the position plus one.
6. `[attr.title]="..."`: the tooltip is a text built from `i` and `count`.

Try it on paper with three topics A, B, C:

| Row | `$index` | `i + 1` | `first` | `last` | `even` | `count` |
|---|---|---|---|---|---|---|
| A | 0 | 1 | true | false | true | 3 |
| B | 1 | 2 | false | false | false | 3 |
| C | 2 | 3 | false | true | true | 3 |

Now press `Reverse order` in your head: C comes first. Fill in a new table. Which columns changed for topic C, and which did not? That is the whole lesson of "position versus identity".

---

## Common problems
- **All rows show 0.** You wrote `{{ $index }}` outside the block, or used the name `i` before declaring it with `let`.
- **Row numbers start at 0.** `$index` is zero-based; use `i + 1`.
- **The wrong rows are tinted.** `$even` is true for index 0, 2, 4. Rows 1, 3, 5 are the tinted ones.
- **Two tags on a one-topic list.** The combined case must be the first branch.
- **Terminal: `Property '$count' does not exist on type 'App'`.** The value was used outside `@for`.
- **Numbers jump after Reverse and you expected them to travel with the topic.** You chose position; decide again.

## Recap
- Inside `@for`: `$index`, `$count`, `$first`, `$last`, `$even`, `$odd`.
- `let i = $index, ...` gives them names; `i + 1` for human counting.
- They exist only inside the block; outside, use the array (`topics.length`).
- Position is not identity: `$index` moves, `topic.id` stays.

## Next
Open `requirements.md`. Day 12 splits each row into its own component, which will force a decision about which of these values stay behind.
