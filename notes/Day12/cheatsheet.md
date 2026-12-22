# Day 12 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `ng generate component topic-card --skip-tests` | new component (class `TopicCard`, selector `app-topic-card`) |
| `name = input('')` | the parent may supply `name`; default `''` |
| `name()` | read an input: call it |
| `<app-topic-card [name]="topic.title" />` | parent hands a value down |
| `imports: [TopicCard]` | the parent must list every child tag |
| `name="x"` vs `[name]="x"` | text `x` vs expression `x` |

## HTML
Component tag = custom element (inline by default) - keep `li` as the direct child of `ul`

## CSS
`:host { display: flex; flex: 1 }` styles the component tag - CSS moves with its markup

## Memory rule
Data goes down through inputs. Describes one item: child. Describes the list: parent.
