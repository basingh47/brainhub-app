# Feature: habits

| | |
|---|---|
| Status | In the app since v0.2.0. ✗, locked days and own order since v0.3.0. Needs `brainhub-web` v0.5.0 or newer |
| Next | [plan for the next version](../../planning/habits/next-version/README.md): a reminder for each habit |
| Last checked against the code | 2027-01-01 |

| Doc | Answers |
|---|---|
| [ui.md](ui.md) | What is on the screen, and what does each tap or swipe do? |
| [logic.md](logic.md) | What are the rules, and what happens step by step? |
| [api.md](api.md) | Which API calls does it make, and when? |

## What you can do

A sheet for one week, Monday to Sunday, with a box for every habit and day. The habits are the same as on the [website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/habits/README.md).

| To | Do this |
|---|---|
| Answer today | tap the box: empty → ✓ → ✗ → empty |
| Correct yesterday | tap the box: ✓ ↔ ✗. Older days are locked |
| See an old week | tap **‹**. You can only look at it, but on Monday you can still change last Sunday |
| Add a habit | **Manage**, then **+** |
| Edit a habit | **Manage**, then tap the habit. New days count from today |
| Change the order | **Manage**, then **↑** or **↓**. The website uses the same order |
| Delete a habit | **Manage**, swipe left, tap **Delete**. **UNDO** shows for 5 seconds |
| Answer today without the sheet | tap the habit in "Today's habits" on the [Today tab](../today/README.md) |
| Refresh | pull the screen down. It also refreshes when you open the tab or the app |

<img src="images/page.png" alt="Habits tab: the sheet of this week with three habits" width="300">

**Words used in these docs**

| Word | Meaning |
|---|---|
| sheet | all boxes of one week, calculated by Laravel. Also the name of the first screen |
| box | one day of one habit |
| tick | the saved answer of one box: ✓ or ✗ |
| planned day | a weekday you chose for the habit |
| locked | the box can no longer be changed |

## Files

**Screens**, in `src/app/(tabs)/habits/`. The tab has two screens, so it is a folder.

| File | Job |
|---|---|
| [`_layout.tsx`](<../../../src/app/(tabs)/habits/_layout.tsx>) | a stack: Manage habits opens on top of the sheet. `anchor: 'index'` keeps the sheet below it, so "back" always goes there |
| [`index.tsx`](<../../../src/app/(tabs)/habits/index.tsx>) | the sheet: only for ticking and looking |
| [`manage.tsx`](<../../../src/app/(tabs)/habits/manage.tsx>) | Manage habits: add, edit, delete, order |

**The feature**, in `src/features/habits/`

| File | Job |
|---|---|
| [`habits-api.ts`](../../../src/features/habits/habits-api.ts) | one function for each API call, and the types |
| [`use-habit-sheet.ts`](../../../src/features/habits/use-habit-sheet.ts) | hook for one week: load, change the week, tick |
| [`use-habits.ts`](../../../src/features/habits/use-habits.ts) | hook for the list on Manage habits: add, edit, delete, order. Also `waitForSaves()` |
| [`week-bar.tsx`](../../../src/features/habits/week-bar.tsx) | arrows, dates, "9 of 13 done" and the progress bar |
| [`week-table.tsx`](../../../src/features/habits/week-table.tsx) | the card with the days and all habits |
| [`habit-box.tsx`](../../../src/features/habits/habit-box.tsx) | one box |
| [`habit-row.tsx`](../../../src/features/habits/habit-row.tsx) | one habit on Manage habits |
| [`habit-form.tsx`](../../../src/features/habits/habit-form.tsx) | the form to add or edit |
| [`habits-card.tsx`](../../../src/features/habits/habits-card.tsx) | "Today's habits" on the Today tab |
| [`days.ts`](../../../src/features/habits/days.ts) | day names, "Every day", "28 Dec – 3 Jan", add days to a date |

## Connected to

| What | How |
|---|---|
| [Today](../today/README.md) | shows `HabitsCard`, with its own `useHabitSheet()` |
| [Authentication](../authentication/README.md) | the token comes from `useSession()`. A `401` logs out |
| [Shared logic](../README.md#shared-logic) | `useApiList` (list, UNDO), `useApiError`, `useRefreshOnOpen`, `api()`, `toDate()` and `toText()` |
| [Shared parts](../README.md#shared-parts) | see [ui.md](ui.md#shared-parts) |
| Website and API (`brainhub-web`) | all data and all counting |

## Tests

None: this repo has no test setup. Check by hand, and compare with the website:

1. Tap today three times: ✓, ✗, empty. Correct yesterday. Tap an older day: nothing happens.
2. Tap several boxes quickly. The counts are right at the end.
3. Look at an old week, then **Go to this week**.
4. Add, edit and move a habit. Tap an arrow several times quickly.
5. Delete a habit and tap **UNDO**. Delete again, and go back to the sheet at once: the habit is gone.
6. Tick on the Today tab, then open Habits.
7. Turn off the internet and tap a box: it goes back, and an error shows.

## Known limitations

- Needs internet: habits are not saved on the phone.
- No reminders.
- A deleted habit cannot be restored after the UNDO time.
