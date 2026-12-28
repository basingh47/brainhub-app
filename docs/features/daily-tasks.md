# Feature: daily tasks

| | |
|---|---|
| Status | Merged in `main` (2026-12-28), not in an app release yet |
| Plan | [design](../planning/daily-tasks/README.md); full plan in the [BrainHub hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/daily-tasks/v1/plan.md) |
| Last updated | 2026-12-28 |

## What it does

The Tasks tab is your to-do list, with the same tasks as on the website.

| To | Do this |
|---|---|
| Add a task | Type at the bottom, then tap **+** or the keyboard's "Done" key |
| Tick or untick | Tap the task. Ticked tasks move to "Completed", which opens and closes |
| Delete | Swipe left and tap "Delete". "UNDO" shows for 5 seconds |
| Refresh | Pull the list down. It also refreshes when you open the tab or the app |

## How it works

| File | Job |
|---|---|
| `src/app/(tabs)/tasks.tsx` | Draws the screen |
| `src/features/tasks/task-row.tsx` | One task: tap and swipe |
| `src/features/tasks/use-tasks.ts` | The list, and everything you can do with it |

| Action | API call |
|---|---|
| Load | `GET /tasks` |
| Add | `POST /tasks` |
| Tick or untick | `PATCH /tasks/{id}` |
| Delete | `DELETE /tasks/{id}` |

All endpoints: [API doc in the hub](https://github.com/basingh47/brainhub/blob/main/docs/api/README.md).

- **Tick:** shows at once. If saving fails, the tick is taken back and an error shows.
- **Delete with UNDO:** the API cannot bring a task back, so the app hides the task and only sends the delete when UNDO is no longer possible: after 5 seconds, when you delete another task, leave the tab, or put the app in the background. If the delete fails, the task comes back.
- **Token no longer valid (`401`):** you go back to the login screen.

## Tests

None yet: this repo has no test setup. Check by hand: add, tick, delete, UNDO, and see the change on the website.

## Known limitations

- Needs internet: tasks are not saved on the phone.
- Only the last deleted task can be undone.
- If the phone closes the app during the 5 seconds, the delete may not be sent and the task is back the next time.
- A title cannot be edited, and there are no dates yet.
