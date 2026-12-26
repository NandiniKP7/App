![Day 16 screen](ui.svg)

# Topic 10 (part 2): Writable Signals, Day 16: Lists and Objects

The picture shows the finished Day 16. Orange tags are labels, not part of the app.

## What is new today
- `topics` and `favoriteIds` are signals.
- `Start` and `Complete` change a topic's status; `Review` only logs.
- A star toggle on each card; a `Sort by time` button; the count line also shows favorites.

## Components
Budget: `App`, `Sidebar`, `TopicCard`. No new component.

| Component | Owns | Data (exact values) | Files |
|---|---|---|---|
| `App` | The data and every change to it | `topics = signal<Topic[]>([...STARTER_TOPICS])`, `favoriteIds = signal<number[]>([])`; methods `setStatus`, `startTopic`, `completeTopic`, `reviewTopic`, `toggleFavorite`, `sortByTime` | `app.*` |
| `TopicCard` | One topic | adds `isFavorite = input(false)` and `favoriteToggled = output<number>()` | `topic-card.*` |
| `Sidebar` | unchanged | unchanged | `sidebar.*` |

## HTML elements used
| Element | What it does |
|---|---|
| `button.fav` with `aria-pressed` | Star toggle |
| `button.secondary` (`Sort by time`) | Sorts a copy |

## CSS used
| Rule | What it does |
|---|---|
| `.fav` | Plain symbol button |
| `.fav[aria-pressed='true']` | Green when set |

## Unchanged from yesterday
Selection, chips, stripes, labels, meta line, badges, log line, the rest of the page.
