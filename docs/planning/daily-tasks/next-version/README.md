# Daily tasks, next version: the app

| | |
|---|---|
| Status | Draft |
| Created | 2027-01-01 |
| Needs first | the website version with the new tasks API |
| Full plan | [`brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/planning/daily-tasks/next-version/README.md): rules, database, API |
| What to do | [TODO.md](TODO.md) |
| How it works now | [how-it-works/daily-tasks/](../../../how-it-works/daily-tasks/README.md) |

## Design

<img src="new-ui/app.png" alt="Tasks tab with the sections Today and From earlier days" width="300">

| | Now | Next version |
|---|---|---|
| Open tasks | one list | **Today**, and below it **From earlier days** with "From Wed, 30 Dec" |
| A completed task | moves to "Completed today" | stays in its place, crossed out |
| Order | newest first | my own order: drag a task by ≡, inside its section. A new task goes to the bottom of Today |
| Reminder | none | 🔔 next to the add box, and in the edit window |

## Reminder

- The **phone** reminds me every day at the chosen time until the task is done. The server only saves the time.
- New package: `expo-notifications`, so this needs a new APK. The app asks for permission when I set the first reminder.
- Ticking, deleting or logging out cancels the reminder.
- Habits and day count use this part too, so it goes in shared code, not in `features/tasks/`.

## Risks

- **Not tested yet:** does a reminder arrive with the app closed, and after a restart? Try this on a real phone first.
- **Dragging** must not disturb scrolling and swiping. If it does, use ↑ and ↓ like habits.
- After a tick on the website, the phone can still remind me once, until the app loads again.

## Done when

- I see today's tasks first, in the same order as on the website
- My phone reminds me of an open task, and not of a completed one
