# Feature: daily tasks

| | |
|---|---|
| Status | List, add, tick and delete merged in `main` (2026-12-28); edit title on `feat/day-count`. Not in an app release yet |
| Plan | [design](../planning/daily-tasks/README.md); full plan in the [BrainHub hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/daily-tasks/v1/plan.md) |
| Last updated | 2026-12-30 |

## What it does

The Tasks tab is your to-do list, with the same tasks as on the website.

| To | Do this |
|---|---|
| Add a task | Type at the bottom, then tap **+** or the keyboard's "Done" key |
| Tick or untick | Tap the box. Ticked tasks move to "Completed today", which is closed at first. Tap it to open |
| Edit the title | Tap the title |
| Delete | Swipe left and tap "Delete". "UNDO" shows for 5 seconds |
| Refresh | Pull the list down. It also refreshes when you open the tab or the app |

![Tasks tab, a row swiped to delete, and the edit window](images/daily-tasks.png)

Left to right: the list with "Completed today" open, a row swiped left, the edit window in dark.

## How it works

| File | Job |
|---|---|
| `src/app/(tabs)/tasks.tsx` | Draws the screen |
| `src/features/tasks/task-row.tsx` | One task: tap and swipe |
| `src/features/tasks/tasks-card.tsx` | The "Today's tasks" card on the [Today tab](today.md) |
| `src/features/tasks/edit-task-modal.tsx` | The window to edit a title |
| `src/features/tasks/tasks-api.ts` | One function per endpoint, and the `Task` type |
| `src/features/tasks/use-tasks.ts` | The list, and everything you can do with it |
| `swipe-to-delete.tsx`, `undo-bar.tsx` in `src/components/` | Delete button and UNDO, shared with day count |
| `use-api-list.ts` in `src/hooks/` | Loading, saving, errors, refreshing and UNDO, shared with day count |

| Action | API call |
|---|---|
| Load | `GET /tasks` |
| Add | `POST /tasks` |
| Tick or untick | `PATCH /tasks/{id}` with `is_done` |
| Edit the title | `PATCH /tasks/{id}` with `title` |
| Delete | `DELETE /tasks/{id}` |

All endpoints: [API doc in the hub](https://github.com/basingh47/brainhub/blob/main/docs/api/README.md).

- **Which tasks:** the API sends open tasks and tasks completed today. Tasks completed on an earlier day are hidden, the same as on the website.
- **Edit:** the window stays open with an error if saving fails, so the text is not lost.
- **Tick:** shows at once. If saving fails, the tick is taken back and an error shows.
- **Swipe:** the first direction of the finger decides. Left starts the swipe; up, down or right is a scroll. Why we do not use the library's swipe: [Lists in the code rules](../workflow/code-rules.md#lists).
- **Delete with UNDO:** the API cannot bring a task back, so the app hides the task and only sends the delete when UNDO is no longer possible: after 5 seconds, when you delete another task, leave the tab, or put the app in the background. If the delete fails, the task comes back.
- **Token no longer valid (`401`):** you go back to the login screen.

## Tests

None yet: this repo has no test setup. Check by hand: add, tick, edit, delete, UNDO, and see the change on the website.

## Known limitations

- Needs internet: tasks are not saved on the phone.
- Only the last deleted task can be undone.
- If the phone closes the app during the 5 seconds, the delete may not be sent and the task is back the next time.
- There are no dates yet.
