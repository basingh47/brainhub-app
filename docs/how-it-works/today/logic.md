# Today: logic

## Rules

| Rule | Where |
|---|---|
| "Good morning" before 12:00, "Good afternoon" before 17:00, then "Good evening". Also "Good morning" just after midnight | `greetingFor()` in [`index.tsx`](<../../../src/app/(tabs)/index.tsx>) |
| Greeting and date use the clock of the phone. What is "today" in the cards comes from the server, with the day in India | `TodayScreen` in `index.tsx` |
| Tasks: the first 3 open tasks of the list. The list is newest first | `TasksCard` in [`tasks-card.tsx`](../../../src/features/tasks/tasks-card.tsx) |
| Habits: every habit whose box for today is empty, ✓ or ✗. So a habit that is not planned today does not show | `HabitsCard` in [`habits-card.tsx`](../../../src/features/habits/habits-card.tsx) |
| Coming up: dates of the type "left", first those of today, then later ones, nearest first. The first 3 show | `nextDates` in `index.tsx`, and `ComingUpCard` in [`coming-up-card.tsx`](../../../src/features/day-count/coming-up-card.tsx) |
| One number shows with its full word ("5 days"), more numbers with the first letter of the unit ("1m 6d") | `shortCount()` in `coming-up-card.tsx` |
| Each card has its own loading and error | `DashboardCard` in [`dashboard-card.tsx`](../../../src/components/dashboard-card.tsx) |

The rules of the data belong to the features: [tasks](../daily-tasks/logic.md), [habits](../habits/logic.md), [day count](../day-count/logic.md).

## What happens when you open it

1. `TodayScreen` calls `useTasks()`, `useHabitSheet()` and `useDayCounts()`.
2. Each hook loads its own data when the tab or the app opens ([Shared logic](../README.md#shared-logic)). The 3 requests run at the same time.
3. Each card shows its data as soon as its own answer is there.

## What happens when you pull down

1. `Screen` calls `handleRefresh()` in `index.tsx`.
2. It calls `load()` of the 3 hooks at the same time, and waits for all of them.
3. Then the spinner goes away. A failed load shows in its own card.

## What happens when you tick a task

`TasksCard` calls `toggleTask()` of `useTasks`, the same function as on the Tasks tab: [steps](../daily-tasks/logic.md#what-happens-when-you-tick-a-task). The card shows only open tasks, so the task leaves it at once. If saving fails, it comes back.

## What happens when you tap a habit

`HabitsCard` calls `toggle()` of `useHabitSheet`, the same function as on the Habits tab. The box changes at once, the change is saved, and then the sheet loads again. The steps are in [habits](../habits/logic.md).

## What the app keeps

Everything is in memory, in the 3 hooks. Nothing is saved on the phone. The Today tab has its own copy of the data, separate from the other tabs. That is why each tab loads again when you open it.

## Special cases

| Case | What happens |
|---|---|
| No internet | every card shows its own error. Data that was already loaded stays |
| One call fails | only that card shows an error |
| Double tap on a task or habit | the second tap does nothing while the first is being saved |
| Changed on the website | you see it at the next refresh |
| App open past midnight | the cards keep the data of yesterday until a refresh. A tap on a habit before that is saved for yesterday, because the box still has that date |
| Token not valid any more (`401`) | you go back to the login screen |

## Add a card for a new feature

1. Make the card in `src/features/<name>/<something>-card.tsx`. Put the content inside a `DashboardCard` with `title`, `href` (the tab), `color`, `isLoading`, `error` and `onRetry`.
2. The card gets its data as props and does not call a hook or the API. Use `null` for "not loaded yet", and show a text when there is nothing.
3. Use the colour of the feature from [`brand.ts`](../../../src/constants/brand.ts), and the text size from [`layout.ts`](../../../src/constants/layout.ts).
4. In `index.tsx`: call the hook of the feature, place the card inside `Screen`, and add its `load()` to `handleRefresh()`.
5. Update these docs.

## Why it works this way

- **3 calls, not one for the whole page:** the cards use the same hooks as the tabs, so there is no second copy of the rules. And one problem does not hide the other cards.
- **The cards get props and have no hook:** the screen needs the `load()` of every hook for pull to refresh.
- **Cards are in their feature folder:** a feature may not import from another feature. Only the screen knows all 3.

## Be careful

- **Do not forget `handleRefresh()`** when you add a card. Without it, pull to refresh skips the new card.
- **Do not copy a rule into a card.** Change it in the feature, and check both tabs.
- **`DashboardCard` hides its content only while `isLoading` is true.** After a failed refresh it shows the old content and the error together. Keep that: the user still sees the data.
