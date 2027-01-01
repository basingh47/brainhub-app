# Feature: habits

| | |
|---|---|
| Status | In the app since v0.2.0. ✗, locked days and own order: built, not in a release yet. They need the website release after v0.4.0 |
| Plan | [design](../planning/habits/v1/README.md); [PRD](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/prd.md) and [technical plan](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/plan.md) in the BrainHub hub |
| Last updated | 2027-01-01 |

## What it does

A sheet for the week, Monday to Sunday, with a box for every habit and day. The same habits as on the website.

| To | Do this |
|---|---|
| Change today | Tap the box: empty → ✓ → ✗ → empty |
| Correct yesterday | Tap the box: ✓ ↔ ✗. Older days are locked |
| See an old week | Tap **‹**. An old week is only to look at. On Monday, last Sunday can still be changed |
| Add a habit | **Manage**, then **+** |
| Edit | **Manage**, then tap the habit. New days count from today |
| Change the order | **Manage**, then **↑** or **↓**. The website uses the same order |
| Delete | **Manage**, swipe left and tap "Delete". "UNDO" shows for 5 seconds |
| Refresh | Pull the screen down. It also refreshes when you open the tab or the app |

| Box | Meaning |
|---|---|
| ✓ green | done |
| green border | today, no answer yet |
| ✗ red | not done: you chose ✗, or the day is over |
| paler ✓ or ✗ | locked |
| dashed border | still to come |
| – | not planned |

![Habits tab and Manage habits](images/habits.png)

Top: this week, an old week, dark. Bottom: Manage habits, a row swiped left, the edit form.

## How it works

| File in `src/features/habits/` | Job |
|---|---|
| `habits-api.ts` | One function per endpoint, and the types |
| `use-habit-sheet.ts` | One week: loading, changing the week, ✓ and ✗ |
| `use-habits.ts` | The list on Manage habits: add, edit, delete, order |
| `week-bar.tsx`, `week-table.tsx`, `habit-box.tsx` | The parts of the sheet |
| `habit-row.tsx`, `habit-form.tsx` | One habit in the list, and the form |
| `habits-card.tsx` | "Today's habits" on the [Today tab](today.md) |
| `days.ts` | Day names, "Every day", "28 Dec – 3 Jan" |

The tab has two screens, so it is a folder: `src/app/(tabs)/habits/` with `index.tsx` (sheet) and `manage.tsx`. Its `_layout.tsx` puts Manage habits on top of the sheet.

| Action | API call |
|---|---|
| Sheet | `GET /habits/sheet`, or `?week=2026-12-21` |
| ✓ or ✗ | `PUT /habits/{id}/ticks/{date}` with `is_done` |
| Empty | `DELETE /habits/{id}/ticks/{date}` |
| List | `GET /habits` |
| Add, edit, delete | `POST /habits`, `PATCH /habits/{id}`, `DELETE /habits/{id}` |
| Order | `PUT /habits/order` with the `ids` of all active habits |

- **Laravel decides:** it sends the `state` of every box, if it can be changed (`can_change`), and all the numbers. The app does not repeat those rules.
- **✓ or ✗:** shows at once, then the sheet loads again. If saving fails, the change is taken back and an error shows. After several quick ticks, the sheet loads once, when all are saved.
- **A ✓ on a day that is not planned any more** (after an edit) cannot become ✗. Laravel refuses it, and the app makes the day empty.
- **Order:** shows at once. Requests go one by one; after quick taps only the newest order is sent next. If the habits were changed on the website, the app gets the new list and shows why.
- **Edit can give a new `id`:** Laravel keeps the old habit for the old weeks. `use-habits.ts` replaces the old one, on the same place in the list.
- **Delete or move, then back to the sheet:** the sheet waits until the change is on the server.
- **Same name:** the form checks it first, and Laravel checks it again.

## Tests

None yet: this repo has no test setup. Check by hand: tap today three times, correct yesterday, tap an older day (nothing happens), move a habit, look at an old week, add, edit and delete a habit, UNDO, tick on the Today tab, and see it all on the website.

## Known limitations

- Needs internet: habits are not saved on the phone.
