# Day count: UI

## Screens and sheets

| Screen or sheet | Opens with | File |
|---|---|---|
| Day count tab | "Day count" in the bar at the bottom | [`day-count.tsx`](<../../../src/app/(tabs)/day-count.tsx>) |
| "New date" sheet | **+** | [`day-count-form.tsx`](../../../src/features/day-count/day-count-form.tsx) |
| "Edit date" sheet | a tap on a card | the same file |
| "Coming up" card | the Today tab | [`coming-up-card.tsx`](../../../src/features/day-count/coming-up-card.tsx) |

## Day count tab

<img src="images/page.png" alt="Day count tab: a date that is today, two coming up, one days since, and Passed closed" width="300">

From top to bottom. A group without dates does not show. Which date goes in which group: [logic.md](logic.md#rules).

| Part | Shows | A tap or swipe does |
|---|---|---|
| Date | today on the phone, like "Wednesday 30 Dec" | |
| Title | "Day count" | |
| **+** | amber button at the top right | opens "New date" |
| Dates that are today | large amber cards, without a heading | see [Cards](#cards) |
| "Coming up" | dates in the future | see [Cards](#cards) |
| "Days since" | dates you count up from | see [Cards](#cards) |
| "▸ Passed (1)" | how many dates are over. Closed at first | opens or closes the list below it. Open shows "▾" |
| The whole list | | pull down to refresh |

### Cards

| Card | Left | Right |
|---|---|---|
| Today | "Today 🎉", below it the emoji and name, and "🔁 every year" if it repeats | nothing |
| Coming up, Days since | emoji, name, date. " · 🔁" after the date if it repeats | the count |
| Passed | the same, with a grey name | the count in words: "20 days ago" |

- **Count with one part:** a large number with the word below it: "12" and "days".
- **Count with more parts:** short units on one line: `5w 2d`, `1y 4m 13d` (y = year, m = month, w = week, d = day).
- **No emoji:** the card shows 📅. A Today card shows only the name.
- **Date:** the date it counts to (`next_date`). For a yearly date that is the next time it comes, not the first date.

| Do this on a card | Result |
|---|---|
| Tap | opens "Edit date" |
| Swipe left | shows the red **Delete** button. Swipe right or tap the card to close it |
| Tap **Delete** | the card goes away, and the bar "Date deleted" with **UNDO** shows at the bottom for 5 seconds |
| Tap **UNDO** | the card comes back |

All cards work like this, also Today and Passed. A screen reader says "Edit Goa trip, 5 weeks 2 days", and has "Delete" as an action because it cannot swipe.

## New date and Edit date

<img src="images/edit.png" alt="Edit date sheet with type, name, emoji, date, format and repeat" width="300">

The picture is from the web version. On a phone, the date field looks different, see the table.

| Part | Shows | A tap does |
|---|---|---|
| Heading | "New date" or "Edit date" | |
| Type | "Days left" or "Days since" | chooses one |
| Name | text, at most 255 characters. Empty: "Goa trip" in grey, as an example | |
| Emoji | 🎂 ✈️ 💍 🎆 🎓 | chooses one. A tap on the chosen one removes it |
| "•••" | box for your own emoji, at most 32 characters. It takes any text | |
| Date, Android | the date like "Fri, 5 Feb 2027" and 📅 | opens the phone's date picker in a window |
| Date, iPhone | the phone's small date picker, in the form | opens the calendar |
| Show as | "Days", "Weeks", "Months", "Years" | chooses one |
| "Repeat every year" | switch, with "For birthdays and anniversaries". Only for "Days left" | on or off |
| **Cancel** | | closes, saves nothing |
| **Save** | amber. Pale and off while the name is empty. "Saving…" while it saves | saves, and closes when it worked |

A tap above the sheet, or the back button on Android, also closes it without saving. What a new date starts with: [logic.md](logic.md#rules).

## Coming up card on the Today tab

| Part | Shows | A tap does |
|---|---|---|
| Header | amber dot, "Coming up", "See all ›" | opens the Day count tab |
| Up to 3 rows | emoji (or 📅), name (at most 2 lines), count | nothing, only to read |

The count is "12 days", `1m 6d`, or "Today 🎉". Without dates: "No dates coming up." A picture is in [Today](../today/README.md).

## States

| State | What you see |
|---|---|
| First load | a large amber spinner |
| First load failed | **Try again** in the middle, and the error in red at the bottom |
| Refresh failed | the old list stays, with the error in red at the bottom |
| No dates | ⏳ "No dates yet" and "Tap + to add a birthday, a trip or something you started." Only when all groups are empty, also Passed |
| Save failed | the sheet stays open with what you typed. The error is in red above the buttons |
| Delete failed | the card comes back, with the error in red at the bottom |
| Dark theme | follows the phone. Dark background, counts in amber (picture below) |

The error texts are in [api.md](api.md#errors). On the Today tab, the card has its own spinner, error and "Try again".

<details>
<summary>Picture: dark theme, with Passed open</summary>

<img src="images/dark.png" alt="Day count tab in dark, with one passed date: 20 days ago" width="300">

</details>

## Shared parts

Explained in [Shared parts](../README.md#shared-parts).

| Component | Used for |
|---|---|
| [`SwipeToDelete`](../../../src/components/swipe-to-delete.tsx) | around every card |
| [`UndoBar`](../../../src/components/undo-bar.tsx) | "Date deleted" and **UNDO** |
| [`FormSheet`](../../../src/components/form-sheet.tsx) | the frame of the form: heading, error, **Cancel**, **Save** |
| [`DashboardCard`](../../../src/components/dashboard-card.tsx) | the frame of the card on the Today tab |

Colours are `dayCount`, `onDayCount` and `dayCountNumber` in [`brand.ts`](../../../src/constants/brand.ts). Sizes come from [`layout.ts`](../../../src/constants/layout.ts).
