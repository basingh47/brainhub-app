# Feature: day count

| | |
|---|---|
| Status | In the app since v0.1.0 |
| Next | [plan for the next version](../../planning/day-count/next-version/README.md) |
| Last checked against the code | 2027-01-01 |

| Doc | Answers |
|---|---|
| [ui.md](ui.md) | What is on the screen, and what does each tap or swipe do? |
| [logic.md](logic.md) | What are the rules, and what happens step by step? |
| [api.md](api.md) | Which API calls does it make, and when? |

## What you can do

The Day count tab shows the days **left** until a date (a trip, a birthday) and the days **since** a date (started the gym). The dates are the same as on the website.

| To | Do this |
|---|---|
| Add a date | Tap **+** |
| Edit | Tap the card |
| Delete | Swipe the card left and tap **Delete**. **UNDO** shows for 5 seconds |
| See dates that are over | Tap "Passed" |
| Refresh | Pull the list down. It also refreshes when you open the tab or the app |

<img src="images/page.png" alt="Day count tab: a date that is today, two coming up, one days since, and Passed closed" width="300">

## Files

| File | Job |
|---|---|
| [`day-count.tsx`](<../../../src/app/(tabs)/day-count.tsx>) | The screen: groups, **+**, empty and error states, opens the form |
| [`use-day-counts.ts`](../../../src/features/day-count/use-day-counts.ts) | The hook: add, edit, delete, and `groupDates()` |
| [`day-count-api.ts`](../../../src/features/day-count/day-count-api.ts) | One function per endpoint, and the types |
| [`day-count-card.tsx`](../../../src/features/day-count/day-count-card.tsx) | One date in the list |
| [`day-count-form.tsx`](../../../src/features/day-count/day-count-form.tsx) | The sheet to add or edit |
| [`choice.tsx`](../../../src/features/day-count/choice.tsx) | Form: a row of buttons where one is chosen |
| [`emoji-field.tsx`](../../../src/features/day-count/emoji-field.tsx) | Form: 5 emojis and a box for your own |
| [`date-field.tsx`](../../../src/features/day-count/date-field.tsx) | Form: the phone's own date picker |
| [`date-field.web.tsx`](../../../src/features/day-count/date-field.web.tsx) | Form: the browser's date box, only for developing on web |
| [`dates.ts`](../../../src/features/day-count/dates.ts) | `showDate()`: "Fri, 5 Feb 2027". `plural()`: "day" or "days" |
| [`coming-up-card.tsx`](../../../src/features/day-count/coming-up-card.tsx) | The "Coming up" card on the Today tab |

## Connected to

| What | How |
|---|---|
| [Today tab](../today/README.md) | Uses `useDayCounts()` and `ComingUpCard` |
| [Authentication](../authentication/README.md) | Every call needs the token of the session |
| [`useApiList`](../README.md#shared-logic) | Loading, saving, errors, refresh on open and UNDO |
| [`src/lib/dates.ts`](../../../src/lib/dates.ts) | `toDate()` and `toText()`: change `2027-02-05` to a date and back |
| [Shared components](../README.md#shared-parts) | Listed in [ui.md](ui.md#shared-parts) |
| Website and API (`brainhub-web`) | Holds the dates and does the [counting](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/day-count/logic.md) |

## Tests

None yet: this repo has no test setup. Check by hand:

- Add, edit and delete a date. Look at the change on the website.
- Delete, then **UNDO**.
- "Days since" with a future date: the error shows in the form.
- Scroll the list with a finger on a card: Delete must not open.
- No internet: an error, and **Try again** when nothing was loaded before.

## Known limitations

- Needs internet: dates are not saved on the phone.
- The form does not show the count while you choose a date.
- If the app stays open past midnight, the numbers are old until the list refreshes.
