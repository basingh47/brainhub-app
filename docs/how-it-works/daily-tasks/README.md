# Feature: daily tasks

| | |
|---|---|
| Status | In the app since v0.1.0 |
| Next | [plan for the next version](../../planning/daily-tasks/next-version/README.md) |
| Last checked against the code | 2027-01-01 |

| Doc | Answers |
|---|---|
| [ui.md](ui.md) | What is on the screen, and what does each tap or swipe do? |
| [logic.md](logic.md) | What are the rules, and what happens step by step? |
| [api.md](api.md) | Which API calls does it make, and when? |

## What you can do

The Tasks tab is your to-do list, with the same tasks as on the website. It has your open tasks, and the tasks you completed today.

| To | Do this |
|---|---|
| Add a task | type at the bottom, then tap **+** or "Done" on the keyboard |
| Tick or untick | tap the box. A ticked task moves to "Completed today" |
| See completed tasks | tap "Completed today". It is closed at first |
| Change the title | tap the title |
| Delete | swipe left and tap **Delete**. **UNDO** shows for 5 seconds |
| Refresh | pull the list down. It also refreshes when you open the tab or the app |

<img src="images/page.png" alt="Tasks tab with three open tasks, and Completed today open with two ticked tasks" width="300">

## Files

In the code the feature is called `tasks`, not "daily tasks".

| File | Job |
|---|---|
| [`tasks.tsx`](<../../../src/app/(tabs)/tasks.tsx>) | the screen: header, list, UNDO, error, add box |
| [`task-row.tsx`](../../../src/features/tasks/task-row.tsx) | one task: box, title, swipe |
| [`edit-task-modal.tsx`](../../../src/features/tasks/edit-task-modal.tsx) | the window to change a title |
| [`tasks-card.tsx`](../../../src/features/tasks/tasks-card.tsx) | the card "Today's tasks" on the [Today tab](../today/ui.md#card-todays-tasks) |
| [`use-tasks.ts`](../../../src/features/tasks/use-tasks.ts) | the hook: the list, and everything you can do with it |
| [`tasks-api.ts`](../../../src/features/tasks/tasks-api.ts) | one function for each API call, and the type `Task` |

## Connected to

| What | How |
|---|---|
| [`use-api-list.ts`](../../../src/hooks/use-api-list.ts) | `useTasks` is built on it: loading, saving, errors, refresh and UNDO. See [Shared logic](../README.md#shared-logic) |
| Shared components | see [ui.md](ui.md#shared-parts) |
| [Today tab](../today/README.md) | uses `useTasks` and `TasksCard`. It has its own copy of the list |
| [Authentication](../authentication/README.md) | gives the token for every call |
| [Daily tasks on the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/daily-tasks/README.md) | same tasks, and the server rules |

## Tests

None yet: this repo has no test setup. Check by hand:

1. Add, tick, untick, edit and delete a task. See each change on the website.
2. Delete a task and tap **UNDO**. Delete another one and leave the tab: it is gone on the website.
3. On a real phone, scroll fast up and down: no Delete button opens. Then swipe a row left on purpose: it opens easily.
4. Turn the internet off, then tick, add and edit: an error shows, and your text stays.

## Known limitations

- Needs internet: tasks are not saved on the phone.
- Only the last deleted task can be undone.
- If the phone closes the app during the 5 seconds of UNDO, the delete may not be sent. Then the task is back the next time.
- Tasks completed on an earlier day are not shown.
- A task has only a title: no date, no reminder, no own order.
