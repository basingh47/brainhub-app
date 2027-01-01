# Feature: Today

| | |
|---|---|
| Status | In the app since v0.1.0. The habits card since v0.2.0, ✗ on it since v0.3.0 |
| Next | [plan for the next version](../../planning/today/next-version/README.md) |
| Last checked against the code | 2027-01-01 |

| Doc | Answers |
|---|---|
| [ui.md](ui.md) | What is on the screen, and what does each tap do? |
| [logic.md](logic.md) | Which data goes in each card, and how do I add a card? |

**No `api.md`:** Today has no API calls of its own. It uses the hooks of the features:

| Card | Hook | Loads with | Feature |
|---|---|---|---|
| Today's tasks | `useTasks` | `GET /tasks` | [daily tasks](../daily-tasks/README.md), [its API calls](../daily-tasks/api.md) |
| Today's habits | `useHabitSheet` | `GET /habits/sheet` | [habits](../habits/README.md), [its API calls](../habits/api.md) |
| Coming up | `useDayCounts` | `GET /day-counts` | [day count](../day-count/README.md), [its API calls](../day-count/api.md) |

## What you can do

The first tab: a small part of each feature on one screen. The website has the same page and calls it "dashboard".

| To | Do this |
|---|---|
| Tick a task | tap its box |
| Set a habit to ✓ or ✗ | tap the habit: empty → ✓ → ✗ → empty |
| See the next 3 dates | look at "Coming up" |
| Open a feature | tap the top line of its card, with "See all ›" |
| Refresh | pull the screen down. It also refreshes when you open the tab or the app |

<img src="images/page.png" alt="Today tab with the cards Today's tasks, Today's habits and Coming up" width="300">

## Files

| File | Job |
|---|---|
| [`index.tsx`](<../../../src/app/(tabs)/index.tsx>) | the screen: greeting and date, calls the 3 hooks, places the 3 cards |
| [`dashboard-card.tsx`](../../../src/components/dashboard-card.tsx) | the frame of every card: title, "See all ›", loading, error |
| [`tasks-card.tsx`](../../../src/features/tasks/tasks-card.tsx) | card "Today's tasks" |
| [`habits-card.tsx`](../../../src/features/habits/habits-card.tsx) | card "Today's habits" |
| [`coming-up-card.tsx`](../../../src/features/day-count/coming-up-card.tsx) | card "Coming up" |

Each card is in the folder of its feature. There is no folder `src/features/today/`.

## Connected to

| What | How |
|---|---|
| [`use-tasks.ts`](../../../src/features/tasks/use-tasks.ts), [`use-habit-sheet.ts`](../../../src/features/habits/use-habit-sheet.ts), [`use-day-counts.ts`](../../../src/features/day-count/use-day-counts.ts) | give the data, and save a tick |
| Shared components | see [ui.md](ui.md#shared-parts) |
| [Authentication](../authentication/README.md) | the tabs only show after login |
| [Dashboard on the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/dashboard/README.md) | same 3 cards, but its own code. The app does not use it |

## Tests

None yet: this repo has no test setup. Check by hand:

1. Tick a task here and see it on the Tasks tab.
2. Tap a habit and see it on the Habits tab.
3. Add a date on the Day count tab and see it under "Coming up", if it is one of the next 3.
4. Open the app without internet: every card shows its own error and **Try again**.

## Known limitations

- A ticked task leaves the card. Untick it on the Tasks tab.
- If the app stays open past midnight, pull down to refresh.
- Needs internet: nothing is saved on the phone.
- The cards and their order are the same for everybody.
