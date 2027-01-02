# Day 23 Cheatsheet (new today)

## Angular
| Item | Meaning |
|---|---|
| `{{ value \| pipe }}` | format for display; the value itself is unchanged |
| `{{ value \| pipe:arg1:arg2 }}` | arguments after colons; text arguments are quoted |
| `uppercase`, `lowercase`, `titlecase` | text pipes (`null` in, nothing out) |
| `date:'EEEE, d MMMM y'` | date to text; letters are case-sensitive: `M` month, `m` minutes |
| `date:'shortDate'` / `'mediumDate'` / `'shortTime'` | named formats (US English by default) |
| `new Date(2026, 11, 8)` | months start at 0: 11 is December |
| `'Text ' + (x \| lowercase)` | a pipe has the lowest precedence: use brackets inside bigger expressions |
| `imports: [DatePipe, UpperCasePipe, ...]` | pipes are imported per component; missing: `NG8004` |
| `lastStudied: Date \| null` | a value that may be missing needs its own sentence on screen |

## HTML
`<time datetime="2026-12-08">` for dates; `[attr.datetime]="date | date:'yyyy-MM-dd'"`

## CSS
Nothing new. `text-transform` changes the look only; a pipe changes the text.

## Memory rule
A pipe changes what you see, never what is stored.
