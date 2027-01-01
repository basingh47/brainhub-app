# Habits v1: app design

| | |
|---|---|
| Status | In progress: in the app since v0.2.0, improvements left. How it works now: [features/habits.md](../../../features/habits.md). What is done and what is next: [TODO.md](../TODO.md) |
| What and why | [PRD in the BrainHub hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/prd.md) |
| How it is built | [Technical plan in the hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/habits/v1/plan.md): logic and API |
| Last updated | 2026-12-31 |

What to build in **this repo**. The rules live in the hub; the website has its own design in `brainhub-web/docs/planning/habits/`. These are drawings in the app's style with sample data, for Thursday 31 December 2026.

## 1. Habits tab: the sheet

| This week | Old week | Dark |
|---|---|---|
| ![Sheet for this week](ui-images/sheet.png) | ![Sheet for an old week](ui-images/old-week.png) | ![Sheet in dark mode](ui-images/dark.png) |

| Section | What it shows |
|---|---|
| **Header** | today's date, title, "Manage" |
| **Week bar** | `‹ ›`, "7 of 10 done", progress bar. `›` is off in the current week |
| **Day row** | Mon to Sun with the date, today is green |
| **Habits** | the name and its result ("3/4" is done / planned until today), then seven boxes below, big enough to tap |
| **Legend** | what the signs mean |

| Box | Meaning | Tap |
|---|---|---|
| ✓ green | done | removes the tick |
| green border | today, not done yet | ticks it |
| ✗ red | planned, but missed | ticks it |
| dashed border | future day | nothing |
| – | not planned | nothing |

An old week is only to look at. Pull down to refresh.

| All done today | No habits yet | No internet |
|---|---|---|
| ![Everything done today](ui-images/all-done.png) | ![Sheet without habits](ui-images/empty.png) | ![Sheet without internet](ui-images/no-internet.png) |

## 2. Manage habits

| List | Swipe left | After delete |
|---|---|---|
| ![Manage habits](ui-images/manage.png) | ![Delete button after a swipe](ui-images/delete.png) | ![Undo bar](ui-images/undo.png) |

Same as Tasks and Day count: tap to edit, swipe left to delete, then UNDO for 5 seconds. So the app does not ask first, like the website does.

| New | Edit | No day | Same name |
|---|---|---|---|
| ![New habit](ui-images/new.png) | ![Edit habit](ui-images/edit.png) | ![No day chosen](ui-images/error.png) | ![Name already used](ui-images/same-name.png) |

A sheet from the bottom. Save is off until there is a name and at least one day.

## 3. Today tab: card

![Today tab with the habits card](ui-images/today.png)

Today's habits. Tap a box to tick, like the tasks card. "See all" opens the Habits tab.
