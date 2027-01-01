# Habits: logic

The examples use one week: **Monday 2026-12-28 to Sunday 2027-01-03, and today is Friday 2027-01-01**.

There are two hooks, and they do not share their data:

| Hook | Holds | Used by |
|---|---|---|
| `useHabitSheet()` in [`use-habit-sheet.ts`](../../../src/features/habits/use-habit-sheet.ts) | the sheet of one week | the sheet, and the Today tab. Each has its own copy |
| `useHabits()` in [`use-habits.ts`](../../../src/features/habits/use-habits.ts) | the list of active habits | Manage habits |

## Rules

**Laravel decides, the app shows.** The states, the locked days, the counts and the effect of an edit are explained in the [logic of the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/habits/logic.md).

| Rule | Where in the app |
|---|---|
| Only a box with `can_change` can be tapped. Laravel allows today and yesterday | `HabitBox` |
| Today: empty → ✓ → ✗ → empty. Yesterday: ✓ ↔ ✗, because a day that is over without an answer is ✗ | `nextState()` in `use-habit-sheet.ts` |
| "Today" is the date in India, sent by Laravel as `sheet.today`. Only the date above the title comes from the phone | `nextState()`, `WeekTable` |
| A tap shows at once. The real numbers come from Laravel after it | `toggle()` |
| One box sends one request at a time | `saving` in `toggle()` |
| Only the newest request for a sheet may change the screen | `lastRequest` in `loadWeek()` |
| The sheet first waits for deletes and new orders that are still being saved | `waitForSaves()` |
| A name must be new among your habits. "gym" and "Gym" are the same. Laravel checks it too | `handleSave()` in `habit-form.tsx` |
| A habit has a name and at least one day. Spaces around the name are removed | `HabitForm` |
| A new habit goes to the bottom | `saveHabit()` |

## What happens when you open the tab

1. `useRefreshOnOpen` calls `load()`. It does this each time you open the tab, come back from Manage habits, or come back to the app.
2. `load()` calls `loadWeek(week.current)`. `week.current` is `null` for this week, or the Monday of the old week on the screen. So an old week stays open when you change tabs.
3. `loadWeek()` waits for `waitForSaves()`, then gets the sheet.
4. Is there a newer request by now? Then this answer is ignored. If not, the sheet shows.

Because `null` means "this week", the sheet moves to the new week by itself at the first refresh on Monday.

## What happens when you tap a box

Example: "Read 10 pages" has id 3. Today is empty, and you tap it. The screen shows "9 of 13 done" and "3/5".

**At once, on the screen** (`toggle()` in `use-habit-sheet.ts`)

1. `HabitBox` calls `onToggle`, and `WeekTable` adds the habit id: `toggle(3, box)`.
2. `toggle()` stops if another week is loading, or if this box is still being saved. The key of the box is `3/2027-01-01`.
3. It puts the key in `saving`, and makes `lastRequest` one higher. A sheet that is already on its way does not know this tap, so its answer will be ignored. An old error disappears.
4. `nextState()` gives the new state: `open` → `done`.
5. `withBox()` makes a copy of the sheet with this box changed, and adds 1 to both "done" numbers: "10 of 13" and "4/5". From ✓ to ✗ it takes 1 away.

**On the server** (`saveState()`, then Laravel)

6. The new state decides the call:

   | Box now | New state | Call |
   |---|---|---|
   | empty, today | ✓ | `PUT /habits/3/ticks/2027-01-01`, `is_done: true` |
   | ✓ | ✗ | `PUT`, `is_done: false` |
   | ✗, today | empty | `DELETE /habits/3/ticks/2027-01-01` |
   | ✗, yesterday | ✓ | `PUT`, `is_done: true` |

7. Laravel checks that the habit is yours and active, that the day is today or yesterday, and for `PUT` that it is planned. Then it saves or deletes the one row of this day, and answers `204` without data.

**After the answer**

8. The key leaves `saving`.
9. If no other box is being saved, `load()` gets the whole sheet again. Now every number comes from Laravel. "All done for today 🎉" also appears only now, because `withBox()` does not change `all_done_today`.

**If saving fails**

- `withBox()` puts the old state and the old numbers back.
- With an answer from the server (like `422`), the sheet loads again, and then the error shows. In this order, because a good load clears the error.
- Without an answer (status 0: no internet, or 15 seconds without an answer), the sheet does not load again. Only the error shows.

**A ✓ on a day that is no longer planned.** You tick Friday, then an edit removes Friday. The ✓ stays. Tap it:

1. The box shows ✗, and the app sends `PUT` with `is_done: false`.
2. Laravel answers `422`, because the day is not planned.
3. `saveState()` sends `DELETE` instead. The sheet loads again, and the box is –.

If the `422` had another reason, the `DELETE` also fails, and its error shows.

## Several fast taps

**On the same box:** a second tap is ignored until the first one is saved. To go from empty to ✗, wait for the answer between the taps.

**On different boxes:** each tap has its own request, and they run at the same time.

| Moment | `saving` | What happens |
|---|---|---|
| tap Walk | Walk | ✓ shows, request 1 starts |
| tap Read | Walk, Read | ✓ shows, request 2 starts |
| answer 1 | Read | not empty, so no load. The sheet would not have Read yet |
| answer 2 | empty | one load for both |
| a new tap during that load | the new box | `lastRequest` goes up, the answer of the load is ignored, and a new load follows later |

So a sheet that was requested before your tap never puts the box back. A refresh that starts while the tick is still being saved can show the old box for a moment; the load after the tick corrects it.

## What happens when you change the week

1. **‹** or **›** calls `goToWeek()` with the Monday of this sheet − 7 or + 7 days (`addDays()`). **Go to this week** calls it with `null`.
2. `isChangingWeek` becomes true: the table is half transparent, and the arrows and boxes do not react. The old sheet stays on the screen.
3. `loadWeek()` gets `GET /habits/sheet?week=2026-12-21`.
4. The answer replaces the sheet. `week.current` is set from the answer, not from the tap: `null` if `is_current`, else `starts_on`.
5. If it fails, the old sheet stays, `week.current` does not change, and the error shows.

**Go to this week** still works during a change. The newest request wins.

## What happens when you add or edit a habit

1. **Save** calls `handleSave()` in `habit-form.tsx`. It removes spaces around the name, and looks for the same name in the other habits.
2. `saveHabit()` in `use-habits.ts` first calls `list.sendDelete()`. If a deleted habit is still in its UNDO time, the real delete goes now. So you can use its name again at once.
3. `list.save()` sends `POST /habits`, or `PATCH /habits/{id}` for an edit. Always with both name and days.
4. The answer goes into the list, and the form closes. If it failed, the form stays open with the error.

### An edit can give a new id

Old weeks must not change after an edit. So for a habit that is older than this week, Laravel ends the old row and makes a new one with a new id ([example](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/habits/logic.md#what-happens-when-you-edit-a-habit)).

Example: you change the days of Gym, id 2. The list is Walk 1, Gym 2, Read 3.

1. The app sends `PATCH /habits/2`. The answer is Gym with **id 4**.
2. `saveHabit()` looks for the **old** id 2, and puts the new habit in its place: Walk 1, Gym 4, Read 3.
3. The next edit, move or delete uses id 4. Id 2 would give `404`.
4. Back on the sheet, this week loads with id 4. The older weeks still have id 2.

## What happens when you move a habit

Example: Walk 1, Gym 2, Read 3. You tap ↑ on Read twice, quickly.

1. `moveHabit()` swaps Read with the habit above it: `[1, 3, 2]`. `newOrder` shows it at once, and `lastOrder` remembers it.
2. Nothing is being sent, so `sendOrder()` starts. It first sends a delete that is still in its UNDO time, because Laravel wants exactly the active habits. Then it sends `PUT /habits/order` with `[1, 3, 2]`.
3. The second tap gives `[3, 1, 2]`. It shows at once. A request is running, so only `lastOrder` changes.
4. The first answer comes. `lastOrder` is different from what was sent, so `[3, 1, 2]` is sent next. After ten quick taps, this is still only the newest order, not all ten.
5. Sent and newest are the same: done. The saved order is in the list, and `newOrder` becomes `null`.

**If it fails,** the loop stops, and the list shows the last saved order with the error.

**If a habit was added or deleted on the website meanwhile, or got a new id by an edit,** Laravel answers `422`. `saveOrder()` loads the new list, then shows "Your habits have changed. Please try again."

## What happens when you delete a habit

The API cannot restore a habit. So the app waits with the real delete ([how UNDO works](../README.md#shared-logic)).

1. **Delete** hides the habit and shows "Habit deleted" with **UNDO**. Nothing is sent yet.
2. **UNDO** within 5 seconds: the habit shows again on its old place. The server never knew about it.
3. Without UNDO, `DELETE /habits/{id}` is sent when the **first** of these happens:
   - 5 seconds are over
   - you delete another habit: only the last one can be undone
   - you add, edit or move a habit
   - you leave Manage habits, or the app goes to the background
4. Laravel ends the habit: it is gone from this week, and stays in the old weeks.
5. If it fails, the habit shows again with the error. A `404` is fine: it was already deleted.

**Back to the sheet directly after a delete or a move:** the change is still on its way. `track()` in `use-habits.ts` keeps these requests in `lastSaves`, and `loadWeek()` waits for them with `waitForSaves()`. So the sheet does not show the deleted habit or the old order.

## What the app keeps

| Where | What |
|---|---|
| State in `useHabitSheet` | `sheet`, `isChangingWeek`, `error` |
| Refs in `useHabitSheet`: a change does not draw the screen again | `week`, `lastRequest`, `saving` |
| State in `useHabits` | the list, hidden (deleted) ids, `newOrder`, `error` |
| Refs in `useHabits` | `lastOrder`, `isSendingOrder` |
| Outside the hooks, one for the whole app | `lastSaves` in `use-habits.ts` |
| Saved on the phone | nothing of habits, only the login |
| Only on the server | habits, ticks, old versions of a habit |

## Special cases

| Case | What happens |
|---|---|
| No internet, tap on a box | the box goes back, and the error shows |
| Slow: no answer after 15 seconds | the same as no internet. If Laravel did save the tick, the next refresh shows it |
| Two boxes quickly, the first fails and the second is saved | the first goes back. Its error can disappear quickly, because the load after the second clears it |
| Tap on a box, then quickly **‹** | if the tick is saved before the old week arrives, the load after the tick wins: you stay on the same week. Tap **‹** again |
| Tick on the Today tab, then quickly open Habits | the sheet does not wait for ticks, only for deletes and orders. It can show the old box until the next refresh |
| Cancel while "Saving…" | the form closes, but the request goes on. The sheet does not wait for an add or edit either |
| Habit deleted on the website, or edited there and given a new id, then a tap on its old box | `404`: the box goes back, the new sheet loads, and "Something went wrong. Please try again." shows |
| App open since yesterday, sheet not refreshed | coming back to the app refreshes it. If it stayed open, a tap changes the date of that box, now yesterday. Two days later Laravel says "This day is over.", and the sheet loads again |
| The phone is in another time zone | the boxes follow India. The date above the title follows the phone |
| The token no longer works (`401`) | back to the login screen |

## Why it works this way

- **Change first, then load again:** the tap feels fast, and the app does not need Laravel's counting rules.
- **Refs for `saving` and `lastRequest`:** they must be right at once, also between two drawings of the screen.
- **One order request at a time:** two at once could arrive in the wrong order, and the older one would win.
- **`lastSaves` is outside the hook:** the sheet and Manage habits are different screens, and it must still be there when Manage habits is closed.
- **Arrows, not dragging:** the same as on the website.

## Be careful

- **Use the habit from the answer after an edit.** Never keep the old id.
- **Do not calculate states or locked days in the app.** Use `state` and `can_change`.
- **`withBox()` changes only the "done" numbers.** If Laravel gets a new number that depends on a tick, it is old until the sheet loads again.
- **Keep `lastRequest.current++` in `toggle()`.** Without it, an older sheet can put the box back for a moment.
- **A new action that changes what the sheet shows** must go through `track()`, if the user can leave Manage habits before it is saved.
- **`sendOrder()` must send a waiting delete first,** or Laravel refuses the order.
- **The Today card uses the same hook.** A change in `use-habit-sheet.ts` changes both screens.
- **Check `swipedRef` before you react to a tap in a row.** The end of a swipe is not a tap.
