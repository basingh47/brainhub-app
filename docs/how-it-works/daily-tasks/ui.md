# Daily tasks: UI

## Screens and sheets

| Screen or sheet | Opens with | File |
|---|---|---|
| Tasks tab | "Tasks" in the bar at the bottom, or the card on the [Today tab](../today/ui.md#card-todays-tasks) | [`tasks.tsx`](<../../../src/app/(tabs)/tasks.tsx>) |
| Edit window | a tap on the title of a task | [`edit-task-modal.tsx`](../../../src/features/tasks/edit-task-modal.tsx) |

The card on the Today tab is explained in [today](../today/ui.md#card-todays-tasks).

## Tasks tab

<img src="images/page.png" alt="Tasks tab with three open tasks, and Completed today open with two ticked tasks" width="300">

From top to bottom:

| Part | Shows | A tap or swipe does |
|---|---|---|
| Date | today on the phone, like "Wednesday 30 Dec" | |
| Title | "My tasks" | |
| Counts | "3 left · 2 done". Hidden when the list is empty | |
| Progress bar | done ÷ all tasks in the list. Hidden when the list is empty | |
| Open tasks | one white row for each task, newest first | see below |
| "▸ Completed today (2)" | the number of ticked tasks. Hidden when there are none. Closed at first | opens (▾) or closes (▸) the ticked tasks |
| Ticked tasks | flat grey rows without a border, with a line through the title | same as an open task |
| UNDO bar | "Task deleted" and **UNDO**, for 5 seconds after a delete | **UNDO** brings the task back |
| Error | red text, see [States](#states) | |
| Add box | "Add a task…", at most 255 characters | "Done" on the keyboard adds the task |
| **+** | purple button. Pale when the box is empty or while the task is being saved | adds the task |

- Date, title, counts and bar scroll away with the list. The UNDO bar, the error and the add box stay at the bottom, above the keyboard.
- After adding, the box is empty and the keyboard stays open for the next task.
- Pull the list down to refresh.

Each row:

| Part | Shows | A tap or swipe does |
|---|---|---|
| Box | empty, or grey with a tick | ticks or unticks. The area you can tap is bigger than the box |
| Title | the full text, on more lines when it is long | opens the edit window |
| Whole row | | swipe left: shows the red **Delete** button |
| **Delete** | bin icon and "Delete" | deletes at once, without a question. The UNDO bar shows |
| Open row | | a tap on it, or a swipe right, closes it |

<details>
<summary>Picture: a row swiped left</summary>

<img src="images/delete.png" alt="Second task moved to the left, with the red Delete button next to it" width="300">

</details>

## Edit window

<details>
<summary>Picture: edit a task, dark theme</summary>

<img src="images/edit-dark.png" alt="Edit task window in the dark theme, with the title Buy milk" width="300">

</details>

It lies in the middle, over the dark screen. Open and ticked tasks can both be edited.

| Part | Shows | A tap does |
|---|---|---|
| Heading | "Edit task" | |
| Title | the title now, at most 255 characters. The keyboard opens at once | "Done" on the keyboard saves |
| Error | red text, only after saving failed | |
| **Cancel** | | closes, saves nothing. A tap outside the window or the Back button of Android does the same |
| **Save** | "Saving…" while it saves. Pale when the title is empty or while it saves | saves and closes the window |

## States

| State | What changes |
|---|---|
| Loading the first time | a large spinner in the middle |
| First load failed | a **Try again** button in the middle, and the error above the add box |
| No tasks in the list | the BrainHub logo, "Nothing to do yet", and "Add your first task below. Small steps make a big day." |
| All tasks ticked | "All done for today 🎉" below the full progress bar. "Completed today" stays |
| Refreshing | the small spinner at the top when you pull. No spinner when it refreshes by itself |
| Adding, ticking or deleting failed | the error above the add box. The list stays |
| Editing failed | the window stays open with the error in it |
| Dark theme | follows the setting of the phone: dark background, lighter purple and red. The buttons **+** and **Try again** keep the same purple |

All error texts are in [api.md](api.md#after-the-answer).

## Shared parts

| Component | Used for |
|---|---|
| [`ProgressBar`](../../../src/components/progress-bar.tsx) | the bar below the counts |
| [`SwipeToDelete`](../../../src/components/swipe-to-delete.tsx) | the swipe and the Delete button of each row |
| [`UndoBar`](../../../src/components/undo-bar.tsx) | "Task deleted" and UNDO |

How they work: [Shared parts](../README.md#shared-parts). The edit window does not use the shared `FormSheet`: it is its own small window in the middle.

**Screen readers:** the box is a checkbox with the title as its name. The title is a button, "Edit Buy milk". A screen reader cannot swipe, so the title also has the action "Delete".
