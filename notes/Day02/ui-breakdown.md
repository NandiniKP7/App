![Day 02 screen](ui.svg)

# Topic 01 (part 2): Setup & Architecture, Day 02: The App Shell

## What is new today
- A two-column shell: dark teal sidebar (220px) and an off-white main area.
- Yesterday's landing screen becomes a rounded hero card inside the main area.
- First use of the box model, `display: flex`, `flex: 1`, `gap`.

## Components
| Component | Owns | Data | Files |
|---|---|---|---|
| `App` | The whole shell: sidebar, main, hero | Brand `❖ LearnBuddy`, 4 menu labels, hero text from Day 01 | `app.ts`, `app.html`, `app.css` |

## HTML elements used
| Element | What it does on screen |
|---|---|
| `div.shell` | Flex container: puts sidebar and main side by side |
| `aside.sidebar` | Dark teal left column |
| `div.brand` | `❖ LearnBuddy` |
| `nav > ul > li` | The four menu labels |
| `main.main` | Right content area |
| `div.hero` | Rounded teal card with Day 01's content |

## CSS used
| Rule | What it does |
|---|---|
| `.shell { display: flex; min-height: 100vh; }` | Row layout, full height |
| `.sidebar { width: 220px; flex-shrink: 0; ... }` | Fixed-width column that cannot shrink |
| `.sidebar ul { display: flex; flex-direction: column; gap: 4px; }` | Menu stack with 4px gaps |
| `.sidebar li { padding: 12px; ... }` | Items at least 40px tall |
| `.main { flex: 1; padding: 32px; background: #f4f7f6; }` | Fills the rest, spaced |
| `.hero { border-radius: 16px; ... }` | Rounded teal card |

## Unchanged from yesterday
The hero content: heading, tagline, HTML/CSS/Angular list, green `Start learning` button, `Built with Angular` link; global `styles.css`; `app.ts` apart from nothing.
