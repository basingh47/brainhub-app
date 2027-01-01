# How it works: start here

For everybody who is new in this project, person or AI agent. This page explains the whole app. Each feature folder explains one feature as it works **now**.

## The features

| Folder | What it does | Tab | Since |
|---|---|---|---|
| [authentication](authentication/README.md) | log in, stay logged in, log out | login screen, Profile | v0.1.0 |
| [today](today/README.md) | today's tasks, habits and next dates on one screen | Today | v0.1.0 |
| [daily-tasks](daily-tasks/README.md) | a to-do list | Tasks | v0.1.0 |
| [habits](habits/README.md) | a sheet for the week with ✓ and ✗ | Habits | v0.2.0 |
| [day-count](day-count/README.md) | days until or since a date | Day count | v0.1.0 |

Start with daily-tasks, the simplest. Habits is the hardest. "Today" is called "dashboard" on the website.

## What is in a feature folder

| File | Answers |
|---|---|
| `README.md` | What can I do with it, and which files belong to it? |
| `ui.md` | What is on the screen, and what does each tap or swipe do? |
| `logic.md` | What are the rules, and what happens step by step? |
| `api.md` | Which API calls does it make, and when? |
| `images/` | How does it look now? |

There is no `database.md`: the app has no database. Today has no `api.md`: it uses the calls of the other features.

## How the project works

Expo (React Native) and TypeScript. All data comes from the API of [`brainhub-web`](https://github.com/basingh47/brainhub-web). The rules, like "which tasks are for today", are on the server, so app and website always agree.

```
src/app/(tabs)/tasks.tsx              screen: shows the list, keeps what you type
        ▼
src/features/tasks/use-tasks.ts       hook: loads and changes the list, handles errors
        ▼
src/features/tasks/tasks-api.ts       one function for each endpoint
        ▼
src/lib/api.ts                        adds the token, sends the request, 15 seconds at most
        ▼
Laravel API (brainhub-web)            rules and database
```

## Project folders

| Folder | What is in it |
|---|---|
| [`src/app/`](../../src/app) | the screens. Expo Router: every file is a screen, `_layout.tsx` is the frame around them |
| [`src/features/`](../../src/features) | one folder for each feature: API file, hooks, components |
| [`src/components/`](../../src/components) | parts that several features use |
| [`src/hooks/`](../../src/hooks) | logic that several features use |
| [`src/lib/`](../../src/lib) | `api.ts` (every request) and `dates.ts` |
| [`src/constants/`](../../src/constants) | `brand.ts` (colours, light and dark) and `layout.ts` (sizes) |
| [`assets/`](../../assets) | icons and splash screen |
| [`app.json`](../../app.json) | name, version, icon, plugins |
| [`docs/`](../README.md) | setup, workflow, how it works, planning |

Names are not always the same: the folder `daily-tasks` here is `tasks` in the code, and `authentication` is `auth`.

## What is saved where

| What | Where |
|---|---|
| Login: token, name, email | on the phone, encrypted ([authentication](authentication/README.md)) |
| Tasks, habits, dates | only on the server. The app keeps them in memory while it is open |

So the app needs internet, and a new phone shows everything after logging in.

## Shared logic

| File | Does | Used by |
|---|---|---|
| [`api.ts`](../../src/lib/api.ts) | sends every request with the token. Turns a failure into an `ApiError` with a message for the user | all |
| [`use-api-list.ts`](../../src/hooks/use-api-list.ts) | a list from the API: load, save, errors, delete with UNDO. Loads again when something was saved while it was loading | tasks, day count, the list of Manage habits |
| [`use-undo-delete.ts`](../../src/hooks/use-undo-delete.ts) | UNDO, see below | `use-api-list.ts` |
| [`use-refresh-on-open.ts`](../../src/hooks/use-refresh-on-open.ts) | loads again when you open the tab or come back to the app; tells when you leave | all tabs except Profile |
| [`use-api-error.ts`](../../src/hooks/use-api-error.ts) | the error text. A `401` (the token no longer works) logs you out | all |
| [`dates.ts`](../../src/lib/dates.ts) | `"2027-02-05"` ↔ a date, without a shift to another day | habits, day count |

**How UNDO works:** the API cannot bring something back. So a delete only hides the row at first. The real delete is sent when UNDO is over: after 5 seconds, when you delete another row, leave the tab, or put the app in the background. If sending fails, the row comes back with an error. If the row was already deleted on the website (`404`), nothing is shown.

## Shared parts

| File | Is |
|---|---|
| [`screen.tsx`](../../src/components/screen.tsx) | a frame with a title, which you can pull down to refresh |
| [`dashboard-card.tsx`](../../src/components/dashboard-card.tsx) | the frame of a card on Today: title, "See all", loading, error with "Try again" |
| [`form-sheet.tsx`](../../src/components/form-sheet.tsx) | the sheet from the bottom with a form, Cancel and Save |
| [`swipe-to-delete.tsx`](../../src/components/swipe-to-delete.tsx) | swipe a row left to show Delete. Made so that scrolling never opens it |
| [`undo-bar.tsx`](../../src/components/undo-bar.tsx) | "Task deleted · UNDO" |
| [`progress-bar.tsx`](../../src/components/progress-bar.tsx) | the bar for "2 of 5 done" |

Rules for using them: [code-rules.md](../workflow/code-rules.md).

## Rules for every feature

- **Screens never call the API.** They use a hook.
- **Light and dark** follow the phone.
- **Every screen** has a state for loading, empty and error.
- **Website first:** a new or changed endpoint must be live before the app release that needs it.

## Writing these docs

- Copy the folder [`_template/`](_template/README.md) for a new feature.
- Update the docs in the same PR as the code. Check the code first, and replace old text instead of adding below it.
- Pictures go in `<feature>/images/`: `page.png`, and one for each other screen or state, 540 × 1140. Use made-up data only: never real names, emails or tasks.
- Only what works today. Plans are in [planning/](../planning/README.md).
