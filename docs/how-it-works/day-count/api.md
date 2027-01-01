# Day count: API calls

The endpoints themselves (fields, rules, errors) are explained in [the website docs](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/day-count/api.md). Here: how the app uses them.

All functions are in [`day-count-api.ts`](../../../src/features/day-count/day-count-api.ts) and use `api()` ([Shared logic](../README.md#shared-logic)). All need the token.

| Function | Call | When |
|---|---|---|
| `getDayCounts()` | `GET /day-counts` | the Day count or Today tab opens, the app opens again on one of them, pull down, **Try again** |
| `addDayCount()` | `POST /day-counts` | **Save** in "New date" |
| `updateDayCount()` | `PATCH /day-counts/{id}`, always with all fields | **Save** in "Edit date" |
| `deleteDayCount()` | `DELETE /day-counts/{id}` | the UNDO time is over, see [logic.md](logic.md#what-happens-when-you-delete-a-date) |

The API puts answers inside `data`. The functions take it out, so the rest of the app gets the list or the date itself.

## Types

`DayCountInput`, what the app sends:

| Field | Type | Used for |
|---|---|---|
| `name` | text | the name on the card |
| `emoji` | text or `null` | the picture on the card |
| `date` | text like `2027-02-05` | the chosen date, in the form |
| `type` | `left` or `since` (`DayCountType`) | the group |
| `format` | `days`, `weeks`, `months`, `years` (`DayCountFormat`) | "Show as". Only the server uses it to count |
| `repeats_yearly` | boolean | 🔁 on the card |

`DayCount`, what the app gets: all fields above, and:

| Field | Type | Used for |
|---|---|---|
| `id` | number | edit and delete |
| `next_date` | text like `2027-02-05` | the date on the card |
| `days` | number | groups and order. 0 = today, less than 0 = passed |
| `count_parts` | units and numbers, like `{ month: 1, day: 6 }` | the count on the card |

## After the answer

| Call | When it works |
|---|---|
| `GET` | the list is replaced, and the error goes away |
| `POST`, `PATCH` | the answer goes into the list, and the form closes |
| `DELETE` | nothing more: the card was already hidden |

### Errors

| Answer | What the user sees |
|---|---|
| `422` | the text from Laravel. "Days since" with a future date: `"Days since" needs today or a past date.` |
| `401` | the login screen |
| `404` on a delete | nothing |
| No answer | "Cannot reach BrainHub. Check your internet connection." |
| Anything else | "Something went wrong. Please try again." |

Where the text shows: [States](ui.md#states). All messages of `api()`: [authentication](../authentication/api.md#messages).
