# Code rules

How we write and organise code in this app, so it stays easy to change as it grows. Claude follows the same rules (see [`CLAUDE.md`](../../CLAUDE.md)).

## Where code goes

```
src/
├── app/            screens and navigation only (Expo Router: every file is a screen)
├── features/       one folder per feature
│   ├── auth/       session.tsx, session-storage.ts
│   ├── day-count/  day-count-api.ts, use-day-counts.ts, day-count-card.tsx, …
│   ├── habits/     habits-api.ts, use-habits.ts, use-habit-sheet.ts, week-table.tsx, …
│   └── tasks/      tasks-api.ts, use-tasks.ts, task-row.tsx
├── components/     UI shared by several features (Screen, DashboardCard, FormSheet, ProgressBar, SwipeToDelete, UndoBar)
├── hooks/          hooks shared by several features (use-color-scheme, use-api-list, use-api-error)
├── lib/            helpers without UI (api.ts, dates.ts)
└── constants/      colours (brand.ts), sizes that are the same on every tab (layout.ts)
```

**Still to do:** a shared `Button` does not exist yet.

New features start in `src/features/<name>/` straight away.

## How data flows

```
screen  →  hook  →  feature API file  →  api()  →  Laravel
tasks.tsx  use-tasks.ts  tasks-api.ts    lib/api.ts
```

| Part | Does | Does not |
|---|---|---|
| Screen | puts components together, keeps small UI state (text in a box, open or closed) | call the API |
| Hook | loads and changes data, handles errors. For a list, use the shared `useApiList` | draw anything |
| Feature API file | one function per endpoint, with types | keep state |
| `api()` | adds the token, timeout, error messages | know about features |

## Rules

1. **Screens never call the API.** They use a hook.
2. **All API calls go through `api()`** in `src/lib/api.ts`. Never use `fetch` directly.
3. **A feature does not import from another feature.** Shared code goes in `components/`, `hooks/` or `lib/`. Only exception: every feature, and the shared hooks `use-api-list.ts` and `use-api-error.ts`, may use the login session from `auth`.
4. **Share code when it is needed a second time**, not before.
5. **One file, one job.** Think about splitting a file at around 200 lines.
6. **No hardcoded colours** in screens or components. Use `useBrandColors()`; add missing colours to `src/constants/brand.ts`, for light and dark.
7. **No `any`.** Give API answers and props a type.
8. **Show every state:** loading, empty, error, and the data.
9. **Accessible:** everything you can tap has an `accessibilityRole`, and a label if it has no text.
10. **No secrets in the app.** Everyone who has the app can read `EXPO_PUBLIC_` values. The login token is only saved with `expo-secure-store`.
11. **Install packages with `npx expo install <package>`**, so the version fits the Expo SDK. First check if Expo or our own code can already do it.
12. **New features come with tests** (test setup is still to do).
13. **Comments say why**, not what the code already says.
14. **Delete unused code.** Git remembers it.
15. **Same sizes on every tab.** Title size, item text size, side space and maximum width come from `src/constants/layout.ts`. Do not write your own numbers for these in a screen. To change a size, change it there, so all tabs change together.

## Lists

These rules come from real problems on the Tasks screen.

1. **Scrolling must never open Delete, and a row must never block scrolling.** Always use the shared `SwipeToDelete`. The first direction of the finger decides: left starts the swipe; up, down or right is a scroll, and the swipe gives up. Only the distance opens Delete, not the speed. The library's `Swipeable` cannot do this, so ESLint does not allow it.
2. **Finished items look lighter than open ones:** no card or border, grey tick, and in a section that is closed at first. Otherwise they compete with what is still to do.
3. **When everything is done, say so** ("All done for today 🎉"). Do not leave the screen empty.
4. **Try every swipe or drag on a real phone** before merging: scroll fast up and down (nothing opens), then swipe on purpose (opens easily). A browser test cannot show how it feels.

## Names

| What | Style | Example |
|---|---|---|
| Files and folders | lowercase with hyphens | `task-row.tsx` |
| Components | PascalCase | `TaskRow` |
| Hooks | `use` + name | `useTasks` |
| Functions, variables | camelCase | `addTask` |
| Yes/no values | `is`, `can`, `has`, `show` | `isLoading` |
| Event props / functions | `on…` / `handle…` | `onDelete`, `handleAdd` |

Import with `@/`, not `../../`: `import { api } from '@/lib/api';`

## Adding a feature

1. Design in `docs/planning/<feature>/next-version/`
2. Laravel endpoint, and its row in the hub's `docs/api/README.md`
3. `src/features/<name>/`: API file, then the hook, then components
4. The screen in `src/app/`
5. Tests, and a folder in `docs/how-it-works/` (copy `_template/`)

## Adding a field

Example: a field `note` for a task. First it must be live in the API.

1. The type in `src/features/tasks/tasks-api.ts`, and the function that sends it
2. The hook, if it builds the data itself
3. The form and the row or card that shows it
4. `ui.md` and `api.md` in `docs/how-it-works/daily-tasks/`

## Who checks what

| Rule | Checked by |
|---|---|
| Types, ESLint rules (also: no library `Swipeable`) | git hook and CI |
| Commit message | git hook |
| Everything else on this page | you, when reading the PR |
