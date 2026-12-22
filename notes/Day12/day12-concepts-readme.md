# Day 12 concepts: a child component that gets data (input)

Example app: a **contacts list** (not your topics). Same idea, you adapt it yourself.

---

## 1. Who is who

| | Parent | Child |
|---|---|---|
| Class | `App` | `PersonCard` |
| Files | `app.ts`, `app.html` | `person-card.ts`, `person-card.html` |
| Owns | the real data: the `people` list | two empty boxes: `name`, `phone` |
| Does | loops over the list, hands values down | shows what is in its boxes |

The child has NO data of its own and cannot see the parent's variables. The parent must **hand the values down**.

---

## 2. The whole example with real values

**Parent `app.ts`: the data lives here**
```ts
people = [
  { id: 1, name: 'Asha', phone: '555-1111' },
  { id: 2, name: 'Ravi', phone: '555-2222' },
];
```

**Parent `app.html`: loop, and hand values down**
```html
@for (person of people; track person.id) {
  <app-person-card [name]="person.name" [phone]="person.phone" />
}
```

**Child `person-card.ts`: two empty boxes**
```ts
import { Component, input } from '@angular/core';

export class PersonCard {
  name = input('');
  phone = input('');
}
```

**Child `person-card.html`: shows what is in the boxes**
```html
<span>{{ name() }}</span>
<span>{{ phone() }}</span>
```

---

## 3. What happens, step by step

Loop round 1: `person` is `{ id: 1, name: 'Asha', phone: '555-1111' }`
1. Angular creates the first card.
2. `[name]="person.name"` puts `'Asha'` into that card's `name` box.
3. `[phone]="person.phone"` puts `'555-1111'` into that card's `phone` box.
4. The card shows: **Asha 555-1111**

Loop round 2: `person` is `{ id: 2, name: 'Ravi', phone: '555-2222' }`
1. Angular creates a second card, separate from the first.
2. Its boxes get `'Ravi'` and `'555-2222'`.
3. It shows: **Ravi 555-2222**

Two cards, each with its own boxes.

---

## 4. Read the tag piece by piece

```html
<app-person-card  [name]  =  "person.name"  />
```
- `app-person-card`: which child to draw (its selector).
- `[name]`: the **child's box** (left side).
- `"person.name"`: the **parent's value** (right side). `person` exists here because of the `@for`.

Left of `=` is the child's box. Right of `=` is the parent's value.

Brackets rule (same as Day 06):
```html
<app-person-card name="Hello" />        <!-- plain text Hello -->
<app-person-card [name]="'Hello'" />    <!-- expression 'Hello', same result -->
<app-person-card [name]="person.name" />  <!-- value from the parent -->
```

---

## 5. Reading a box: round brackets

An input is a small box Angular fills.
- `name` = the box itself.
- `name()` = what is inside the box.

Forget `()` and the screen shows text like `[Input Signal ...]`. No error, only your eyes catch it.

---

## 6. Making the component

Second terminal:
```
ng generate component person-card --skip-tests
```
You get `person-card.ts`, `.html`, `.css`. Class `PersonCard`, selector `app-person-card`. If the terminal says the files went into a folder, fix the import path.

The parent must list the child (Day 04): put `PersonCard` into `imports: []` of `App` and add the `import` line at the top. Forget it, and the terminal says the element is not known.

---

## 7. What moves to the child, what stays

Ask about each piece of a row: "does it describe **one person**, or **the list**?"
- One person (name, phone, a Call button): moves to the child.
- The list (row number, First/Last label, stripes): stays in the parent. The child could sit in any list and would not know its place.

The `li` stays in the parent too. A `ul` may hold `li` directly and nothing else.

---

## 8. Data goes one way

Parent to child only. The child may read `name()`, but cannot change it. If the screen shows a wrong value, look at the owner: the parent.

---

## 9. CSS

- `<app-person-card>` is an unknown tag, so it behaves like an inline `span`. In the child's CSS, `:host` means "the tag that carries this component". Give it `display: flex` to make it a row.
- CSS follows its markup. A rule for an element that now lives in the child must move to the child's CSS file. Left in `app.css`, it quietly stops working (Day 05).
- If the child uses a class whose rule also serves other things in `app.css` (like a shared button class), the child needs its own copy of that rule.

---

## Common problems
- `not a known element`: missing in `imports`.
- `can't bind to 'x'`: the input name differs between parent and child.
- `[Input Signal ...]` on screen: you wrote `name`, not `name()`.
- Colours gone: CSS not moved.
- Row squashed: `:host` has no `display: flex`.

## Say it in one line
"The parent hands a value down with `[x]="..."`, the child declares `x = input(...)` and reads `x()`."
