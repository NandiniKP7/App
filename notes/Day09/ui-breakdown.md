![Day 09 screen](ui.svg)

# Topic 06: Two-Way Binding, Day 09: Today's Check-in

## What is new today
- A check-in section with four radio options, a Save button and a plan line.
- `FormsModule` in `App`'s `imports`.

## Components
| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | Shell, hero, cards, search, check-in | previous data + `draftMinutes = 30`, `savedMinutes = 30`; method `savePlan`; getter `planText` | `app.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `section.checkin`, `h2` | The section |
| `fieldset.options > legend` | The question and its group |
| `label.option > input[type=radio]` | Four choices (15, 30, 60, 0) |
| `button.save`, `p.plan` | Save and the saved plan |

## CSS used
| Rule | What it does |
|---|---|
| `.options` | Row of choices, no default fieldset border |
| `.option`, `.option.checked` | Selectable box, green when chosen |
| `.save`, `.save:disabled` | Green button, grey when nothing to save |
| `.plan` | Bold plan line |

## Unchanged from yesterday
Everything above the check-in section; `sidebar.*`; `public/icons/`.
