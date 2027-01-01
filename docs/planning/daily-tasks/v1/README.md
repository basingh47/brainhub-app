# Daily tasks v1: design

| | |
|---|---|
| Status | Built: in the app since v0.1.0. What is done and what is next: [TODO.md](../TODO.md) |
| How it works now | [features/daily-tasks.md](../../../features/daily-tasks.md) |
| Full plan | [BrainHub hub: daily-tasks v1 plan](https://github.com/basingh47/brainhub/blob/main/docs/planning/daily-tasks/v1/plan.md) (goal, scope, data, steps) |

This folder holds the **design** for this repo. The plan and the decisions live in the hub; this copy shows what to build here.

## App design

![App design](ui-images/design-app.png)

- **Tasks tab** in the bottom tab bar (Today, Tasks, Habits, Day count).
- Add box at the **bottom**, near the thumb; swipe left to delete, then "Task deleted · UNDO" for 5 seconds.
- Empty state with the logo and a friendly message; light and dark theme.

## The other platform

For reference, so web and app stay alike:

![Other design](ui-images/design-web.png)

## Design decisions

| # | Question | Decision |
|---|---|---|
| 1 | Where tasks live | Web: own page `/tasks` + a "Today's tasks" card on the dashboard (top 3, "See all"). App: a **Tasks** tab |
| 2 | Add box | Web: at the **top**. App: at the **bottom**, near the thumb |
| 3 | How to add | Enter on web, the keyboard "Done" key in the app, or the Add / + button |
| 4 | Ticking a task | It moves to a collapsible **"Completed (n)"** section, crossed out |
| 5 | Deleting | Web: Delete button on mouse-over. App: **swipe left**. No "Are you sure?": a **"Task deleted · UNDO"** message for 5 seconds |
| 6 | Empty list | Friendly message: "Nothing to do yet. Add your first task below." |
| 7 | Order | Newest first |
| 8 | Long titles | Wrap onto more lines, never cut |

Look: brand colours (tasks = indigo `#4F46E5`), Space Grotesk for headings, light and dark theme. A progress bar shows "3 left · 2 done".

States to build: empty, normal, many tasks (scrolling), loading (app), error (empty title, save failed), light and dark.
