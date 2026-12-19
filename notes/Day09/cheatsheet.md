# Day 09 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `[(ngModel)]="x"` | two-way binding (`[ngModel]` + `(ngModelChange)`) |
| `FormsModule` | must be in `imports` |
| `[value]="30"` | number |
| `value="30"` | text `"30"` |
| draft vs saved | form talks to the draft; Save copies to saved |
| `{{ typeof x }}` | allowed in templates |

## HTML
`fieldset` + `legend` for a group - `label` around input - `type="radio"` with the same `name`

## CSS
`.options` reset (`border: none; padding: 0`) - selectable box (`border`, `border-radius`, `cursor: pointer`) - state class

## Memory rule
Two-way binding changes data immediately. When you need confirmation, bind to a draft.
