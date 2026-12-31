# Day 21: One Description of a Topic (models and interfaces)

![What we build today](ui.svg)

Since Day 10 a topic has been described by an `interface` at the top of `app.ts`, while the card received loose pieces: text for the status, text for the level. Two parts of the app share a vocabulary (`'done'`, `'Medium'`) that lives only in your memory. Today the vocabulary moves into **one file**, and the compiler starts checking it everywhere. A typo like `'finished'` stops being a quiet bug and becomes a red error before you save the file.

## What you will learn
**Angular / TypeScript:** a model file, `interface`, `type` aliases, union of literals, `readonly`, optional `?`, typed arrays, typed signals and inputs, `Record` as an exhaustive table, what types cannot do at runtime.
**HTML:** showing optional content only when it exists.
**CSS:** nothing new today (that is itself the lesson: types change safety, not looks).

---

## Part 1: Models (TypeScript in Angular)

### 1. What a model is
A **model** is the written description of a piece of data your app handles: which fields, of which types. It is not a component, has no template and shows nothing. Convention: a file named `topic.model.ts` that only exports types.

> QE comparison: it is the schema of your test data, written once and enforced by the compiler instead of by a review.

### 2. Interface
```ts
export interface Topic {
  readonly id: number;
  title: string;
  status: TopicStatus;
  minutes: number;
  level: TopicLevel;
  note?: string;
}
```
`export` makes it importable from other files: `import { Topic } from './topic.model';`. The braces list fields and types. An interface exists **only** for the compiler; it vanishes from the built app.

### 3. Union of literals: a closed list of allowed values
```ts
export type TopicStatus = 'todo' | 'in-progress' | 'done';
```
A **type alias** gives a name to any type. `'todo' | 'in-progress' | 'done'` means "exactly one of these three texts". Anything else, including `'finished'` or `'Done'`, is a compile error:
```ts
const t: Topic = { id: 9, title: 'X', status: 'finished', ... };   // error
```
Compare Day 10, where `status: string` accepted any text and a typo became a grey `Unknown` badge at run time. Now the typo is found while you type.

### 4. `readonly`
`readonly id: number` means "set once, never reassigned". `topic.id = 7` is an error. Ids are exactly that kind of field: changing one would break every list that points at it (favorites, selection).

### 5. Optional with `?`
`note?: string` means the field may be **missing**. Its type is then `string | undefined`. Every place that reads it must cope: `const note = this.note(); return note ? ... : ...`. The `?` is how a model says "not every topic has one" honestly.

### 6. Typed arrays, signals and inputs
```ts
const STARTER_TOPICS: Topic[] = [ ... ];
topics = signal<Topic[]>([...STARTER_TOPICS]);
difficulty = input<TopicLevel>('Easy', { alias: 'level' });
```
The same name `Topic` is used for the array, the signal's content and (field by field) the card's inputs. Change the model in one place and every use is re-checked. Return types too: `setStatus(id: number, status: TopicStatus)` refuses any other text.

### 7. A transform at the boundary
The card still accepts messy text for `status` (Day 13). The transform now converts to a precise type:
```ts
function toStatus(value: string): TopicStatus | 'unknown' {
  const clean = value.trim().toLowerCase();
  return clean === 'todo' || clean === 'in-progress' || clean === 'done' ? clean : 'unknown';
}
status = input<TopicStatus | 'unknown', string>('todo', { transform: toStatus });
```
`input<A, B>` reads: the card **stores** type `A` and **accepts** type `B`. After the transform, inside the card the status is one of four exact values, so the rest of the card never meets a surprise.

### 8. `Record`: a table the compiler checks for gaps
```ts
const STATUS_LABELS: Record<TopicStatus | 'unknown', string> = {
  done: 'Done', 'in-progress': 'In progress', todo: 'To do', unknown: 'Unknown',
};
```
`Record<KeysType, ValueType>` is an object that must have **every** key of the union. Delete the `todo` line and the build fails. Add a fourth status to the union and every `Record` over it demands a new entry. That is an *exhaustive* table: the compiler keeps your lists complete.

### 9. Types are erased
When the app is built, `Topic`, `TopicStatus` and `readonly` disappear. At run time there is just JavaScript, and **data from outside** (saved text, later HTTP responses) can still contain anything. Types protect the code **you** write; they do not validate what arrives. That is why `loadFavorites` (Day 20) still checks its input by hand, and why the card keeps a safe `'unknown'` branch. Rule: **trust types inside the app, check data at its edges.**

### 10. What is a model, what is a component?
Components (budget: `App`, `Sidebar`, `TopicCard`) have templates and selectors. A model file has neither: no `@Component`, no `imports` array. Models, pipes, services, guards are not components; adding `topic.model.ts` does not change the component count.

---

## Part 2: HTML for something that may not exist

### 11. Only render what is there
Two topics carry a `note`; three do not. The note is added to the details sentence **only when present**:
```ts
const note = this.note();
return note ? base + ' Note: ' + note : base;
```
Never print an empty label such as `Note:` followed by nothing: it looks like a bug and screen readers still announce the label. Optional data means optional markup.

---

## Part 3: CSS

### 12. Nothing new
No stylesheet changes today. A good sign for a refactor of the type system: the screen looks the same, the code is safer. Compare with `ui.svg`: the only visible change is the two notes inside the open details panels.

---

## Part 4: Read the model and its users piece by piece
1. `topic.model.ts` is imported by `app.ts` (for `Topic` and `TopicStatus`) and by `topic-card.ts` (for `TopicStatus` and `TopicLevel`).
2. `STARTER_TOPICS: Topic[]` is checked field by field when you write it.
3. `signal<Topic[]>` makes every read (`this.topics()`) typed; `t.status` is a `TopicStatus` everywhere.
4. The card's `status` input accepts text and stores one of four exact values.
5. `STATUS_LABELS[this.status()]` can never be `undefined`: the record is complete.
Find one place in the app where a typo in a status used to survive and now cannot.

---

## Part 5: What the compiler still cannot do
| Problem | Caught by the compiler? |
|---|---|
| `status: 'finished'` in data written in code | yes |
| `topic.id = 7` | yes |
| A missing key in `STATUS_LABELS` | yes |
| A status from saved or downloaded text | **no**: types are erased; the transform handles it |
| A CSS class that does not exist (`status-paused`) | no |
| A topic with a title nobody can read | no |
For the "no" rows you need tests (Days 62-64), careful boundaries, and your own eyes.

---

---

## Part 6: Before and after, in one table

| Place | Day 20 (loose) | Day 21 (typed) |
|---|---|---|
| Shape of a topic | `interface Topic` inside `app.ts` | `export interface Topic` in `topic.model.ts` |
| `status` field | `string` | `TopicStatus` |
| `level` field | `string` | `TopicLevel` |
| `id` | any number, changeable | `readonly` |
| Card's `status` input | `input('todo', { transform })` returning `string` | `input<TopicStatus \| 'unknown', string>` |
| Badge lookup | `Record<string, string>` plus a check with `Object.hasOwn` | `Record<TopicStatus \| 'unknown', string>`: complete by construction |
| A note on a topic | not possible | `note?: string`, shown only when present |
| `setStatus(id, status)` | accepts any text | accepts a `TopicStatus` only |

### 13. Naming habits
- File: `topic.model.ts` (singular noun, dot, `model`).
- Interfaces and types: `PascalCase` (`Topic`, `TopicStatus`).
- Literal values: the same text the app shows or stores (`'in-progress'`).
- One model file per concept until it grows; Day 22 adds nested models.

### 14. Why this counts as testing
A closed list plus an exhaustive `Record` is a test that runs **every time you save**: it fails the build if a case is forgotten. You have written no test file, yet the app now refuses a whole class of defects. Remember the feeling when you start writing real tests on Day 62: the cheapest check is the one the compiler already does for you.

## Common problems
- **Terminal: type `string` is not assignable to type `TopicStatus`.** A plain `string` variable was passed where the union is expected; give the variable the model type.
- **Terminal: type `'blocked'` is not assignable to type `TopicStatus`.** The compiler is doing its job; see exercise 3 for testing unknown data on purpose.
- **Terminal: cannot assign to `id` because it is a read-only property.** Build a new object with `{ ...t, ... }` instead.
- **Terminal: `Topic` is not exported / cannot find name.** Missing `export` or missing `import`.
- **The note line shows `Note: undefined`.** The optional value was printed without a check.
- **A new status shows no colour.** The union and `STATUS_LABELS` were updated but the CSS class was not.

## Recap
- One model file, imported wherever a topic appears.
- Unions of literals close the list of allowed values; `readonly` and `?` say how fields behave.
- `Record<Union, T>` makes a table the compiler keeps complete.
- Types vanish at run time: check data from outside at the boundary.

## Next
Open `requirements.md`.
