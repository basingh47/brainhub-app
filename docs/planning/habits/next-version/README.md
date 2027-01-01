# Habits, next version: the app

| | |
|---|---|
| Status | Draft |
| Created | 2027-01-01 |
| Needs first | the website version with `reminder_time`, and the reminder part of [daily tasks](../../daily-tasks/next-version/README.md) |
| Full plan | [`brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/planning/habits/next-version/README.md): rules, database, API |
| What to do | [TODO.md](TODO.md) |
| How it works now | [how-it-works/habits/](../../../how-it-works/habits/README.md) |

## Design

<img src="new-ui/app.png" alt="Edit a habit with a reminder, and a notification for Gym" width="300">

- **Add and edit sheet:** an optional time, "Reminder".
- **Manage habits:** 🔔 18:00 next to the habit. Not on the sheet, which stays small.

## Reminder

- Once, at that time, only on the planned days, and not when today is already ✓ or ✗.
- A repeating notification cannot skip one day. So the app plans single notifications for the **next 14 days**, each time it loads the habits, and after a tick or an edit.
- Deleting a habit or logging out cancels them.

## Decide first

Today and the sheet load `GET /habits/sheet`, which has no reminder time. Only Manage habits loads `GET /habits`. So where does the app get the times from?

- **Call `GET /habits` too when the app opens** (my choice: no change to the API), or
- add the time and the days to the sheet.

## Risks

- If I do not open the app for 14 days, the reminders stop until I open it.
- After a tick on the website, the phone can still remind me until the app loads again.

## Done when

- My phone reminds me of Gym at 18:00 on Friday, and not on Saturday
- No reminder when Gym is already ticked in the app
