# Daily tasks: logic

## Rules

| Rule | Where |
|---|---|
| The list has open tasks, and tasks completed today. The server decides this, with the day in India: [rules on the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/daily-tasks/logic.md#rules) | `getTasks()` in [`tasks-api.ts`](../../../src/features/tasks/tasks-api.ts) |
| The app splits this one list into open and ticked by `is_done` | `open` and `done` in [`tasks.tsx`](<../../../src/app/(tabs)/tasks.tsx>) |
| Newest first. The server sorts, and a new task goes to the top. Ticking does not change the order, so an unticked task goes back to its old place | `addTask()` in [`use-tasks.ts`](../../../src/features/tasks/use-tasks.ts) |
| A title is never empty and has at most 255 characters. Spaces at the start and end are removed | `handleAdd()` in `tasks.tsx`, `handleSave()` in [`edit-task-modal.tsx`](../../../src/features/tasks/edit-task-modal.tsx) |
| A tick shows before the server answers. Adding and editing show only after the answer | `toggleTask()`, `addTask()` and `editTask()` in `use-tasks.ts` |
| One tick at a time for each task | `savingIds` in `use-tasks.ts` |
| A delete waits 5 seconds before it is sent | `deleteTask` in `use-tasks.ts`, with `remove()` of `useApiList` |

## What happens when you open the tab

1. `TasksScreen` calls `useTasks()`, which uses `useApiList` with `getTasks` and `deleteTask`.
2. `useApiList` loads the list each time the tab or the app opens ([Shared logic](../README.md#shared-logic)).
3. The screen builds one array `rows`: open tasks, the line "Completed today", and the ticked tasks when it is open. A `FlatList` draws it.

## What happens when you add a task

1. **+** or "Done" calls `handleAdd()` in `tasks.tsx`. It stops if the text is empty or a task is being added.
2. `addTask()` in `use-tasks.ts` sends `POST /tasks` through `list.save()`.
3. It worked: the task from the answer goes to the top of the list. The box becomes empty, but only if you did not change the text while it was saving.
4. It failed: the text stays and the error shows.

## What happens when you tick a task

1. The box calls `toggleTask()` in `use-tasks.ts`, but not when the row is being swiped or is open (`swipedRef` in [`task-row.tsx`](../../../src/features/tasks/task-row.tsx)).
2. If the last tick of this task is still being saved, nothing happens.
3. `list.change()` changes the task on the screen at once. It moves to the other part of the list.
4. `list.save()` sends `PATCH /tasks/{id}` with only `is_done`.
5. It worked: the task from the answer replaces the one in the list. It failed: the old task comes back and the error shows.

## What happens when you edit a title

1. A tap on the title puts the task in `editing` (`tasks.tsx`), and `EditTaskModal` opens.
2. **Save** calls `handleSave()`. If the title did not change, the window closes without a call.
3. `editTask()` sends `PATCH /tasks/{id}` with only `title`.
4. It worked: only the title in the list changes, and the window closes. It failed: the window stays open with the error, so the text is not lost.

## What happens when you delete a task

1. **Delete** calls `deleteTask()`, which is `remove()` of `useApiList`.
2. The task is hidden and the UNDO bar shows. Nothing is sent yet.
3. **UNDO** shows the task again. Nothing was sent.
4. Without UNDO, `DELETE /tasks/{id}` is sent after 5 seconds, or earlier: when you delete another task, leave the tab, or put the app in the background.
5. If the delete fails, the task comes back with an error. A `404` counts as deleted.

The code for this is shared: [Shared logic](../README.md#shared-logic).

## What the app keeps

| Where | What |
|---|---|
| Memory, in `useTasks` | the list, the error, hidden (deleted) tasks, ticks being saved |
| Memory, in `tasks.tsx` | the text in the add box, if "Completed today" is open, the task in the edit window |
| Saved on the phone | nothing of this feature |
| Only on the server | when a task was ticked, older completed tasks, deleted tasks |

The Tasks tab and the Today tab each call `useTasks()`, so each has its own list. They agree again because each loads when you open it.

## Special cases

| Case | What happens |
|---|---|
| No internet | an error shows. A loaded list stays on the screen. Nothing is saved to send later |
| Slow answer | after 15 seconds the call stops, with the same error as without internet. The server may still have saved it: adding again can then make the task twice. Refresh first |
| Double tap on **+** | the second tap does nothing while the first is being saved |
| Double tap on a box | the second tap does nothing while the first is being saved |
| Typing the next task while one is being saved | the new text stays |
| Add works, but the first load failed | the list loads again, so you see all tasks |
| Cancel while "Saving…" | the window closes, but the change is still saved |
| Changed on the website | you see it at the next refresh |
| Edited here and on the website | the last save wins |
| Deleted on the website, then ticked or edited here | the general error. The task stays until the next refresh |
| Delete or tick a task, then switch at once between Tasks and Today | the other tab can load before the change is saved, and show the old state until its next refresh |
| Midnight | completed tasks leave the list at the next refresh. Until then the old list stays. The date in the header changes when the screen is drawn again |
| Phone in another time zone | the date in the header is the one of the phone, the list follows the day in India |
| Token not valid any more (`401`) | you go back to the login screen |

## Why it works this way

- **The delete waits:** the API has no call to bring a task back. So UNDO must come before the delete is sent.
- **A tick shows at once:** you do it often, and it is easy to take back. A new task needs its `id` from the server first.
- **One `FlatList` for both parts:** the whole screen scrolls as one, and pull to refresh works everywhere.
- **Ticked tasks are grey and closed at first:** they must not compete with what is still to do. See [Lists in the code rules](../../workflow/code-rules.md#lists).
- **Our own swipe, not the one of the library:** scrolling must never open Delete. The reason is in the same [Lists](../../workflow/code-rules.md#lists).

## Be careful

- **Check `swipedRef` before you react to a tap** in `task-row.tsx`. Without it, the end of a swipe also ticks or edits the task.
- **`editTask()` must change only the title in the list.** A tick of the same task can still be on its way, and the full answer would undo it on the screen.
- **Give `useApiList` functions from `tasks-api.ts`,** not functions made inside a component. A new function on each render makes it load again and again.
- **`useTasks` is used in two places,** the Tasks tab and the Today tab. Check both after a change.
