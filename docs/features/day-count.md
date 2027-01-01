# Feature: day count

| | |
|---|---|
| Status | In the app since v0.1.0 |
| Plan | [design](../planning/day-count/v1/README.md); full plan in the [BrainHub hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/day-count/v1/plan.md) |
| Last updated | 2026-12-30 |

## What it does

The Day count tab shows the days **left** until a date (a trip, a birthday) and the days **since** a date (started the gym), with the same dates as on the website.

| To | Do this |
|---|---|
| Add a date | Tap **+** |
| Edit | Tap the card |
| Delete | Swipe left and tap "Delete". "UNDO" shows for 5 seconds |
| See dates that are over | Tap "Passed" |
| Refresh | Pull the list down. It also refreshes when you open the tab or the app |

Order: Today, Coming up (nearest first), Days since (newest start first), Passed (closed at first).

![Day count tab, the form, and dark](images/day-count.png)

Left to right: the list, the form to edit a date, dark with "Passed" open. On the phone, the date field opens the phone's own picker.

## How it works

| File in `src/features/day-count/` | Job |
|---|---|
| `day-count-api.ts` | One function per endpoint, and the types |
| `use-day-counts.ts` | Adds, edits and deletes; puts the dates in groups |
| `day-count-card.tsx` | One date |
| `coming-up-card.tsx` | The "Coming up" card on the [Today tab](today.md) |
| `day-count-form.tsx` | The sheet to add or edit |
| `choice.tsx`, `emoji-field.tsx`, `date-field.tsx` | Parts of the form |
| `dates.ts` | Shows a date as "Fri, 5 Feb 2027"; "day" or "days" |

The screen is `src/app/(tabs)/day-count.tsx`. Shared with other features: `swipe-to-delete.tsx`, `undo-bar.tsx` and `form-sheet.tsx` in `src/components/`, `dates.ts` in `src/lib/` (changes `2027-02-05` to a date and back), and `use-api-list.ts` in `src/hooks/` (loading, saving, errors, refreshing and UNDO).

| Action | API call |
|---|---|
| Load | `GET /day-counts` |
| Add | `POST /day-counts` |
| Edit | `PATCH /day-counts/{id}`, always with all fields |
| Delete | `DELETE /day-counts/{id}` |

- **Counting:** Laravel counts (`days`, `count_parts`), so web and app show the same number. The app only sorts and groups. A count with more than one part is short on the card: `1y 4m 13d`.
- **Date picker:** the phone's own picker, from `@expo/ui`. It does not exist on web, so `date-field.web.tsx` uses the browser's date box.
- **Swipe and UNDO:** work the same as in [daily tasks](daily-tasks.md).

## Tests

None yet: this repo has no test setup. Check by hand: add, edit, delete, UNDO, "Days since" with a future date (error), and see the change on the website.

## Known limitations

- Needs internet: dates are not saved on the phone.
- No live preview ("Goa trip is in 38 days") in the form yet.
- If the app stays open past midnight, pull down to refresh the numbers.
