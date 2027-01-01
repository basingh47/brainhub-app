# Day count: logic

The server counts, the app only sorts, groups and shows. How the counting works (yearly dates, 29 February, months): [logic of the website](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/day-count/logic.md).

## Rules

| Rule | Where |
|---|---|
| The app never counts days. It shows `days` and `count_parts` from the API | [`day-count-api.ts`](../../../src/features/day-count/day-count-api.ts) |
| The API does not sort. The app makes the groups below | `groupDates()` in [`use-day-counts.ts`](../../../src/features/day-count/use-day-counts.ts) |
| A name is needed. Spaces at the start and end are removed | `canSave` and `handleSave()` in [`day-count-form.tsx`](../../../src/features/day-count/day-count-form.tsx) |
| An empty emoji is sent as `null` | `handleSave()` |
| "Days since" never repeats: it always sends `repeats_yearly: false` | `handleSave()` |
| A new date starts as "Days left", today, "Days", no emoji, no repeat | `useState` in `DayCountForm` |
| "Coming up" on the Today tab: dates of today, then the nearest. At most 3 | [`index.tsx`](<../../../src/app/(tabs)/index.tsx>) and [`coming-up-card.tsx`](../../../src/features/day-count/coming-up-card.tsx) |

The groups, in the order of the screen:

| Group | Which dates | Order |
|---|---|---|
| `today` | type `left`, `days` is 0 | as the API sends them |
| `comingUp` | type `left`, `days` more than 0 | nearest first |
| `since` | type `since` | newest start first |
| `passed` | type `left`, `days` less than 0 | latest first |

One sort is enough for all: by the size of `days`, without the minus.

## What happens when you open the tab

1. `useRefreshOnOpen` calls `load()` of `useApiList` ([Shared logic](../README.md#shared-logic)). It does this each time the tab or the app opens.
2. `load()` calls `getDayCounts()`, which sends `GET /day-counts`.
3. `useDayCounts()` puts the list through `groupDates()`.
4. `DayCountScreen` draws one `DayCountCard` for each date. Until the first answer, `groups` is `null` and the spinner shows.

## What happens when you save a date

1. **+** calls `setForm({ date: null })`, a tap on a card calls `setForm({ date })`. This opens `DayCountForm`. An edit starts with the saved values, and with the first date (`date`), not `next_date`.
2. Each change goes into `input`, the state of the form.
3. **Save** calls `handleSave()`. It cleans the values (see [Rules](#rules)) and calls `onSave`.
4. The screen calls `saveDate(input, id)` in `useDayCounts()`. With an id it calls `updateDayCount()`, without one `addDayCount()`.
5. **It worked:** the answer replaces the old date in the list, or is added. The groups are made again, so the card moves to the right place. The form closes. The list is not loaded again.
6. **It failed:** `saveDate()` returns `false`. The form stays open and shows the error.

## What happens when you delete a date

1. **Delete** calls `deleteDate(date)`, which calls `remove(date.id)` of `useApiList`.
2. The card is hidden at once, and the UNDO bar shows. Nothing is sent yet.
3. **UNDO** within 5 seconds: the card shows again. The server never knew.
4. After 5 seconds, or when you leave the tab or the app, or delete another date: `deleteDayCount()` sends `DELETE /day-counts/{id}`.

Why it waits, and the details: [Shared logic](../README.md#shared-logic).

## What the app keeps

| Where | What |
|---|---|
| Memory, in `useDayCounts()` | the list, the error, and the date that waits for UNDO |
| Memory, in the screen | which form is open, and if Passed is open |
| Memory, in the form | what you typed. Gone when the form closes |
| Saved on the phone | nothing |
| Only on the server | all dates, and how to count them |

The Day count tab and the Today tab each call `useDayCounts()`, so each has its own list. They do not share changes: each loads again when you open it.

## Special cases

| Case | What happens |
|---|---|
| No internet | an error, see [States](ui.md#states). Nothing is kept to send later |
| Slow answer | after 15 seconds it counts as no internet |
| Double tap on **Save** | sent once: the button is off while it saves |
| **Cancel** while it saves | the form closes, but the date is still saved |
| The first load failed, then you add a date | it is saved, and the full list is loaded |
| Changed on the website | you see it after the next refresh |
| Edited here, already deleted on the website | `404`: the form stays open with an error |
| Deleted here, already deleted on the website | no error: it is gone anyway |
| Delete, then go to the Today tab at once | the delete and the new list are sent at almost the same time. The date can still show in "Coming up" until the next refresh |
| Midnight | the numbers stay old until the next refresh |
| Phone not on the time of India | the server counts with the date in India. The date at the top and the first date in the form use the phone, so they can be one day different |
| Change to "Days since" and back | the switch "Repeat every year" keeps its value while the form is open |
| "Days left" with a past date, not yearly | allowed. It goes to Passed |
| "Days since" today | stays under "Days since" with "0 days", not in the amber card |
| The token does not work any more | back to the login screen, see [authentication](../authentication/logic.md#what-happens-when-the-token-no-longer-works) |

## Why it works this way

- **The server counts:** web and app always show the same number, and the rules for months and leap years exist once.
- **Edit sends all fields:** the API needs them, also when only one changed.
- **`toDate()` and not `new Date('2027-02-05')`:** JavaScript reads that text as UTC, which can be another day on the phone.
- **Two files for the date field:** the picker from `@expo/ui` does not exist on web. Expo takes `date-field.web.tsx` on web and `date-field.tsx` on the phone.
- **`hasFailed` in the form:** the error belongs to the whole tab. Without `hasFailed`, a new form would show an old error.

## Be careful

- `groupDates()` is used by two tabs. A change also changes the Today tab.
- Short units use the first letter of the unit (`unit[0]`). A new unit with the same first letter would look the same.
- The card checks `swipedRef` before it opens the form. Without it, a swipe also opens the form.
- Use `SwipeToDelete`, not the library's `Swipeable`: see [Shared parts](../README.md#shared-parts).
- `date-field.tsx` and `date-field.web.tsx` need the same props (`DateFieldProps`).
