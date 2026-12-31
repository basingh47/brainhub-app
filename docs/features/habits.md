# Feature: habits

| | |
|---|---|
| Status | Built on `feat/habits`, not in an app release yet. Needs the habits API on the live site |
| Plan | [design](../planning/habits/README.md); [PRD](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/prd.md) and [technical plan](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/plan.md) in the BrainHub hub |
| Last updated | 2026-12-31 |

## What it does

A sheet for the week, Monday to Sunday, with a box for every habit and day. The same habits as on the website.

| To | Do this |
|---|---|
| Tick or untick | Tap a box: today, or an earlier day of this week |
| See an old week | Tap **‹**. An old week is only to look at |
| Add a habit | **Manage**, then **+** |
| Edit | **Manage**, then tap the habit. Old weeks stay the same |
| Delete | **Manage**, swipe left and tap "Delete". "UNDO" shows for 5 seconds |
| Refresh | Pull the screen down. It also refreshes when you open the tab or the app |

| Box | Meaning |
|---|---|
| ✓ green | done |
| green border | today, not done yet |
| ✗ red | planned, but missed |
| dashed border | still to come |
| – | not planned |

![Habits tab and Manage habits](images/habits.png)

Top: this week, an old week, dark. Bottom: Manage habits, a row swiped left, the edit form.

## How it works

| File in `src/features/habits/` | Job |
|---|---|
| `habits-api.ts` | One function per endpoint, and the types |
| `use-habit-sheet.ts` | One week: loading, changing the week, ticking |
| `use-habits.ts` | The list on Manage habits: add, edit, delete |
| `week-bar.tsx`, `week-table.tsx`, `habit-box.tsx` | The parts of the sheet |
| `habit-row.tsx`, `habit-form.tsx` | One habit in the list, and the form |
| `habits-card.tsx` | "Today's habits" on the [Today tab](today.md) |
| `days.ts` | Day names, "Every day", "28 Dec – 3 Jan" |

The tab has two screens, so it is a folder: `src/app/(tabs)/habits/` with `index.tsx` (sheet) and `manage.tsx`. Its `_layout.tsx` puts Manage habits on top of the sheet.

| Action | API call |
|---|---|
| Sheet | `GET /habits/sheet`, or `?week=2026-12-21` |
| Tick, untick | `PUT` or `DELETE /habits/{id}/ticks/{date}` |
| List | `GET /habits` |
| Add, edit, delete | `POST /habits`, `PATCH /habits/{id}`, `DELETE /habits/{id}` |

- **Laravel decides:** it sends the `state` of every box and all the numbers. The app does not repeat those rules.
- **Tick:** shows at once, then the sheet loads again. If saving fails, the tick is taken back and an error shows. After several quick ticks, the sheet loads once, when all are saved.
- **Edit can give a new `id`:** Laravel keeps the old habit for the old weeks. `use-habits.ts` replaces the old one in the list.
- **Delete, then back to the sheet:** the sheet waits until the delete is on the server, so the habit does not show again.
- **Same name:** the form checks it first, and Laravel checks it again.

## Tests

None yet: this repo has no test setup. Check by hand: tick and untick, look at an old week, add, edit and delete a habit, UNDO, tick on the Today tab, and see it all on the website.

## Known limitations

- Needs internet: habits are not saved on the phone.
- After changing the days in the middle of a week, an earlier day of that week can show a cross. You can still tick it.
