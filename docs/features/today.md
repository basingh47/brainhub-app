# Feature: Today (dashboard)

| | |
|---|---|
| Status | In the app since v0.1.0. The habits card since v0.2.0 |
| Last updated | 2027-01-01 |

## What it does

The first tab: a small part of each feature on one screen, like the dashboard on the website.

| Card | Shows | You can |
|---|---|---|
| Today's tasks | How many are left and done, and the first 3 open tasks | Tap the box to tick. Tap the title to open Tasks |
| Today's habits | The habits planned for today, in your own order | Tap one: empty → ✓ → ✗ → empty |
| Coming up | The next 3 dates, nearest first, starting with today | Only read |

"See all" opens the tab of that card. Pull the screen down to refresh. It also refreshes when you open the tab or the app.

![Today tab in light and dark](images/today.png)

Left to right: light, dark.

## How it works

| File | Job |
|---|---|
| `src/app/(tabs)/index.tsx` | Calls the hooks and places the cards |
| `src/components/dashboard-card.tsx` | The frame of every card: title, "See all", loading and error |
| `src/features/tasks/tasks-card.tsx` | "Today's tasks" |
| `src/features/habits/habits-card.tsx` | "Today's habits" |
| `src/features/day-count/coming-up-card.tsx` | "Coming up" |

- **No API of its own:** it uses `GET /tasks`, `GET /habits/sheet` and `GET /day-counts`, with the same hooks as the tabs (`useTasks`, `useHabitSheet`, `useDayCounts`). The requests run at the same time.
- **One card can fail alone:** each card has its own loading, error and "Try again".

A new feature adds its own card in `src/features/<name>/`, inside a `DashboardCard`.

## Tests

None yet: this repo has no test setup. Check by hand: tick a task and see it on the Tasks tab, tick a habit and see it on the Habits tab, add a date and see it under "Coming up", and open the app without internet (every card shows an error).

## Known limitations

- A ticked task leaves the card. Untick it on the Tasks tab.
- If the app stays open past midnight, pull down to refresh.
