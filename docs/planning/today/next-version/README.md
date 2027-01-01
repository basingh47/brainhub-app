# Today, next version: the app

| | |
|---|---|
| Status | Draft |
| Created | 2027-01-01 |
| Needs first | the [next version of daily tasks](../../daily-tasks/next-version/README.md) in the app |
| Full plan | [dashboard in `brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/planning/dashboard/next-version/README.md): the same card on the website |
| What to do | [TODO.md](TODO.md) |
| How it works now | [how-it-works/today/](../../../how-it-works/today/README.md) |

A proposal, not decided yet.

## Design

<img src="new-ui/app.png" alt="Today tab with a completed task, a reminder time and a task from an earlier day" width="300">

Only the card "Today's tasks" changes:

| | Now | Next version |
|---|---|---|
| A tap on the box | ticks the task, and it leaves the card | ticks it, and it stays crossed out when there is a free place. Tap again to untick |
| How many | 3 open tasks | 4 tasks: open ones first, then completed ones in the free places |
| Order | newest first | my own order, today's tasks before earlier days |
| Extra | nothing | 🔔 the reminder time, or "From 30 Dec" |

"Coming up" gets its colours with [day count](../../day-count/next-version/README.md).

## How

Only `src/features/tasks/tasks-card.tsx`. The data comes from `useTasks()`, as now: no new API call.

## Done when

- I tick and untick a task on Today, and the Tasks tab shows the same
