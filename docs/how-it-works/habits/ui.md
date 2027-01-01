# Habits: UI

What happens behind each tap is in [logic.md](logic.md).

## Screens and sheets

| Screen or sheet | Opens with | File |
|---|---|---|
| Habits (the sheet of a week) | the **Habits** tab, or "See all" on the Today card | [`index.tsx`](<../../../src/app/(tabs)/habits/index.tsx>) |
| Manage habits | **Manage** on the sheet (`/habits/manage`) | [`manage.tsx`](<../../../src/app/(tabs)/habits/manage.tsx>) |
| New habit | **+** on Manage habits, or the **Add** button of the empty sheet (`/habits/manage?add=1`) | [`habit-form.tsx`](../../../src/features/habits/habit-form.tsx) |
| Edit habit | a tap on a habit on Manage habits | [`habit-form.tsx`](../../../src/features/habits/habit-form.tsx) |
| "Today's habits" card | the Today tab | [`habits-card.tsx`](../../../src/features/habits/habits-card.tsx) |

## Habits

<img src="images/page.png" alt="Sheet of this week: week bar, days, three habits with seven boxes each, and the legend" width="300">

From top to bottom:

| Part | Shows | A tap or swipe does |
|---|---|---|
| Date | today by the clock of the phone: "Friday 1 Jan" | |
| **Manage** | always there | opens Manage habits |
| **‹** | pale when there is no older week with a habit | the week before |
| Week | "28 Dec – 3 Jan", or "21 – 27 Dec" inside one month | |
| **›** | pale on this week | the next week |
| Count | "9 of 13 done": all habits together, planned until today | |
| Progress bar | done ÷ planned | |
| Lock line | only on an old week, see [States](#states) | |
| "All done for today 🎉" | only when every habit of today is ✓ | |
| Days | Mon to Sun with the day number. Today is on green | |
| Habit | name, its own count like "4/5" ("–" when nothing was planned yet), and 7 boxes | a box of today or yesterday changes |
| Legend | "✓ done   ✗ not done   – not planned" and "Tap today or yesterday to change it. Older days are locked." Only on this week | |
| **Go to this week** | only on an old week | this week |

Pull down to refresh. While another week is loading, the table is half transparent, and the arrows and boxes do not react.

### The boxes

Laravel sends the state of each box. [`habit-box.tsx`](../../../src/features/habits/habit-box.tsx) only draws it.

| Look | State | Meaning |
|---|---|---|
| green with ✓ | `done` | done |
| empty, green border | `open` | today, no answer yet |
| red with ✗ | `missed` | not done: you chose ✗, or the day is over without an answer |
| empty, dashed border | `future` | still to come |
| – | `off` | not planned |
| paler than normal | any, with `can_change` false | the day is over and locked |

A box that cannot change is not a button. A screen reader reads the habit, the day and the state: "Gym, Friday 1 January: not done".

## Manage habits

<img src="images/manage.png" alt="Manage habits with three habits, each with two arrows" width="300">

| Part | Shows | A tap or swipe does |
|---|---|---|
| **‹ Back to sheet** | | back to the sheet |
| **+** | | opens the form "New habit" |
| Habit | name, and its days: "Every day" or "Mon, Wed, Fri" | tap: opens "Edit habit". Swipe left: shows **Delete** |
| **↑** **↓** | pale for the first ↑ and the last ↓ | moves the habit one place |
| **Delete** | only after a swipe left | deletes without a question, and shows the UNDO bar |
| Hint | "Tap to edit. Swipe left to delete. Use the arrows to change the order." | |
| "Habit deleted" bar | for 5 seconds after a delete | **UNDO** brings the habit back |

Swipe right or tap the open row to close it. Screen readers cannot swipe, so they have "Delete" as an action on the habit. Pull down to refresh.

<details>
<summary>Picture: a row swiped left</summary>

<img src="images/delete.png" alt="The Gym row moved to the left, with a red Delete button" width="300">

</details>

## New habit and Edit habit

The same form, at the bottom of the screen.

<details>
<summary>Picture: Edit habit</summary>

<img src="images/edit.png" alt="Edit habit form with the name Gym and Mon, Wed, Fri selected" width="300">

</details>

| Part | Shows | A tap does |
|---|---|---|
| Name | the name, or the example "Morning walk". At most 255 characters | |
| Days | 7 buttons. Green = planned. A new habit starts with all 7 | on or off |
| Hint | only for an edit: "New days count from today. Days that are over stay the same." | |
| **Cancel**, or the dark area above the form | | closes without saving |
| **Save** | pale when the name is empty or no day is chosen. "Saving…" while it saves | saves, then closes |

| Message in the form | When |
|---|---|
| "You already have a habit with this name." below the name | **Save** with a name of another habit in the list. Goes away when you type |
| "Choose at least one day." below the days | no day is chosen |
| the error of the API, above the buttons | saving failed. The form stays open with your text |

## Today's habits card

On the Today tab. Pictures are in [Today](../today/README.md).

| Part | Shows | A tap does |
|---|---|---|
| "Today's habits", "See all ›" | | opens the Habits tab |
| Count and progress bar | "1 left · 2 done". Left = no answer yet, so a ✗ is not "left" | |
| "All done for today 🎉" | when all are ✓ | |
| Habit | all habits planned today. ✓: grey name with a line through it. ✗: red box | empty → ✓ → ✗ → empty. The name can be tapped too |
| "No habits planned today." or "No habits yet." | instead of the count | |

## States

| State | Habits | Manage habits |
|---|---|---|
| First load | green spinner | green spinner |
| First load failed | **Try again**, and the error at the bottom | the same |
| A later call failed | the error at the bottom. The sheet stays | the error at the bottom. The list stays |
| No habits | "🌱 No habits yet", "Add the things you want to do every week, then tick them here." and **Add your first habit**. It says **Add a habit** when an older week has habits | "No habits yet. Tap + to add one." |
| Old week | "🔒 This week is over. You can only look at it." | |
| Old week, and yesterday was its Sunday | "🔒 This week is over. Only Sunday can still be changed, until tonight." | |
| Old week without habits | "No habits in this week." | |

The week bar is hidden only when this week is empty and no older week has habits. All error messages are in [api.md](api.md#errors).

<details>
<summary>Picture: an old week</summary>

<img src="images/old-week.png" alt="Sheet of 21 to 27 December: all boxes are paler, with the lock line and Go to this week" width="300">

</details>

<details>
<summary>Picture: dark theme</summary>

<img src="images/dark.png" alt="The sheet of this week in the dark theme" width="300">

</details>

The dark theme follows the phone. The colours are `habits`, `habitsStrong`, `onHabitsStrong`, `missed` and `missedBackground` in [`brand.ts`](../../../src/constants/brand.ts).

## Shared parts

Explained in [Shared parts](../README.md#shared-parts).

| Component | Used for |
|---|---|
| `ProgressBar` | week bar and Today card |
| `SwipeToDelete` | a row on Manage habits |
| `UndoBar` | "Habit deleted" |
| `FormSheet` | the form |
| `DashboardCard` | the frame of the Today card |
