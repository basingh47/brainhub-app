# Day count v1: design

| | |
|---|---|
| Status | Built: in the app since v0.1.0. How it works now: [features/day-count.md](../../../features/day-count.md). What is done and what is next: [TODO.md](../TODO.md) |
| Design and decisions | [BrainHub hub: day count v1 design](https://github.com/basingh47/brainhub/blob/main/docs/planning/day-count/v1/design.md) |

> **Name changed on 2026-12-29:** this feature was called "Countdown". It is now **Day count**, because it counts days left and days since. The images still show the old name.

This folder holds the **design** for this repo. The decisions live in the hub; this copy shows what to build here.

## App design

![App design](ui-images/design-app.png)

- **Day count tab** in the bottom tab bar.
- List with a "Today 🎉" card on top; each card shows the days left in a big number.
- **+** opens a bottom sheet: name, emoji, date, "Repeat every year" switch, live "in 45 days" preview.
- Passed one-time dates in a collapsible "Passed (n)" section; light and dark theme.

## The other platform

For reference, so web and app stay alike:

![Other design](ui-images/design-web.png)

## Design decisions

| # | Question | Decision |
|---|---|---|
| 1 | Where it lives | Web: own page `/day-count` + a "Coming up" card on the dashboard (next 3, "See all"). App: a **Day count** tab |
| 2 | Order | Nearest date first |
| 3 | Today | A date that is today gets a big **Today 🎉** card at the top |
| 4 | What a card shows | Emoji, name, date, and a **big number of days left** |
| 5 | Repeat | "Repeat every year" for birthdays and anniversaries (🔁). After the day, it jumps to next year by itself |
| 6 | One-time dates that are over | Move to a collapsible **"Passed (n)"** section ("3 days ago") |
| 7 | Adding | App: bottom sheet. Web: a small window (modal). Fields: name, emoji, date, repeat every year. A live preview: "Goa trip is in 45 days" |
| 8 | Edit / delete | Web: Edit and delete buttons on mouse-over. App: tap a card to edit, swipe left to delete (with Undo, like tasks) |

Look: accent colour **amber `#F59E0B`** for day count (proposed 4th brand colour next to indigo, rose and green), Space Grotesk for numbers and headings, light and dark theme.

Ideas, not decided yet: "turns 58" when a birth year is given; an optional note ("don't forget to call!").

States to build: empty, normal, a date today, passed dates, loading (app), error (no name, no date), light and dark.
