# Day 13: Inputs with rules

## Ex 1: Required or default?

| Input | Required or default | Default | Why |
|---|---|---|---|
| `name` | required | none | it is required, so the parent must add it |
| `status` | default | `'todo'` | if the parent does not give it, the card uses the default |
| `minutes` | default | `0` | shows `No estimate` |
| `difficulty` | default | `'Easy'` | the default is used when the parent gives no level |

### Experiments
- Left out `name`: because it is required, it must be added (the build stops without it).
- Left out `status`: no error. Every row has the Todo badge and a Start button.

## Ex 2: One name outside, another inside
- `difficulty` can be renamed to anything inside the card, because it has an alias. `app.html` keeps using `[level]`.
- When is an alias a good idea: when we want to change the variable name.
- When is it a smell: when it gives two names to the same thing in a small app, where renaming everywhere is easy. You have one more name to remember.

## Check: messy status
- I changed one topic's status in `topics.ts` to `'DONE'`.
- Because of `tidy` it is in done state only: the row shows Done and no Start button.
- The data in the parent still says `'DONE'`; the transform only cleans the card's copy.
