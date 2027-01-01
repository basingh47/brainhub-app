# Habits: API calls

Fields, rules and errors of the endpoints: [habits API of the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/habits/api.md). All endpoints of BrainHub: [API list](https://github.com/basingh47/brainhub/blob/main/docs/api/README.md). Here: how the app uses them.

All functions are in [`habits-api.ts`](../../../src/features/habits/habits-api.ts) and use `api()` ([Shared logic](../README.md#shared-logic)). Every call sends the login token.

| Function | Call | When |
|---|---|---|
| `getHabitSheet(week)` | `GET /habits/sheet`, or `?week=2026-12-21` for another week | the sheet or the Today tab opens, the app comes back, pull down, another week, after a tick |
| `tickHabit(id, date, isDone)` | `PUT /habits/{id}/ticks/{date}` with `{ "is_done": true }` | a box becomes ✓ (`true`) or ✗ (`false`) |
| `clearTick(id, date)` | `DELETE /habits/{id}/ticks/{date}` | a box of today becomes empty, or Laravel refused a ✗ with `422` |
| `getHabits()` | `GET /habits` | Manage habits opens, the app comes back, pull down, after a refused order |
| `addHabit(body)` | `POST /habits` with `{ "name": "Gym", "days": [1, 3, 5] }` | **Save** on a new habit |
| `updateHabit(id, body)` | `PATCH /habits/{id}` with `name` and `days`, always both | **Save** on an edit |
| `deleteHabit(id)` | `DELETE /habits/{id}` | the UNDO time ends, see [logic.md](logic.md#what-happens-when-you-delete-a-habit) |
| `saveHabitOrder(ids)` | `PUT /habits/order` with `{ "ids": [3, 1, 2] }`, all active habits | **↑** or **↓** |

## Types

**`Habit`**, for Manage habits. `HabitInput` is the same without `id`.

| Field | Used for |
|---|---|
| `id` | the address of edit and delete, and the order. Can change after an edit |
| `name` | the row and the form |
| `days` | 1 = Monday to 7 = Sunday. `showDays()` makes "Mon, Wed, Fri" |

**`HabitSheet`**, one week

| Field | Used for |
|---|---|
| `starts_on`, `ends_on` | the dates in the week bar and above the boxes, and the week before or after |
| `today` | the green day, the next state of a box, the habits on the Today card |
| `is_current` | this week or an old week: lock line, legend, **›**, **Go to this week** |
| `has_older_week` | can you tap **‹**? |
| `done`, `planned` | "9 of 13 done" and the progress bar |
| `all_done_today` | "All done for today 🎉" on the sheet. The Today card counts its own boxes |
| `habits` | the rows, in your order (`SheetHabit`) |

**`SheetHabit`:** `id`, `name`, `done` and `planned` ("4/5"), and `boxes`: 7, Monday to Sunday.

**`Box`**

| Field | Used for |
|---|---|
| `date` | the address of a tick, like `2027-01-01` |
| `state` | `done`, `open`, `missed`, `future` or `off`, see [ui.md](ui.md#the-boxes) |
| `can_change` | can the box be tapped? |

## After the answer

| Call | When it works |
|---|---|
| Sheet | replaces the whole sheet, and clears the error |
| `tickHabit`, `clearTick` | the answer is empty. The sheet loads again when no other tick is being saved |
| List | replaces the whole list, and clears the error |
| Add | the new habit goes to the bottom, and the form closes |
| Edit | the answer replaces the habit with the old id, on the same place, and the form closes |
| Delete | nothing to see: the habit was already hidden |
| Order | the saved order goes into the list |

What the app does when a call fails is in [logic.md](logic.md), at each action.

## Errors

| Answer | What the user sees |
|---|---|
| none: no internet, or 15 seconds without an answer | "Cannot reach BrainHub. Check your internet connection." |
| `401` | the login screen |
| `404` on a delete | nothing: the habit was already deleted |
| `422` | the message of Laravel: "You already have a habit with this name.", "This day is over.", "Your habits have changed. Please try again." |
| `422` on a ✗ | nothing, if the `DELETE` that follows works |
| `429` | "Too many tries. Wait a minute and try again." |
| others, like `403`, `404` or `500` | "Something went wrong. Please try again." |

The error shows at the bottom of the screen, in the form, or in the Today card.
