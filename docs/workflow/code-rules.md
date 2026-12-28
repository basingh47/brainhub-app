# Code rules

How we write and organise code in this app, so it stays easy to change as it grows. Claude follows the same rules (see [`CLAUDE.md`](../../CLAUDE.md)).

## Where code goes

```
src/
├── app/            screens and navigation only (Expo Router: every file is a screen)
├── features/       one folder per feature
│   ├── auth/       session.tsx, session-storage.ts
│   └── tasks/      tasks-api.ts, use-tasks.ts, task-row.tsx
├── components/     UI shared by several features (Screen, Button)
├── hooks/          hooks shared by several features (use-color-scheme)
├── lib/            helpers without UI (api.ts)
└── constants/      colours
```

**We are moving to this structure.** Until a file has moved, it is in the old place:

| Now | Moves to |
|---|---|
| `src/context/session.tsx`, `src/lib/session-storage.ts` | `src/features/auth/` |
| `src/hooks/use-tasks.ts`, `src/components/task-row.tsx` | `src/features/tasks/` |
| API calls inside `use-tasks.ts` | `src/features/tasks/tasks-api.ts` |

New features start in `src/features/<name>/` straight away. Delete this table when everything has moved.

## How data flows

```
screen  →  hook  →  feature API file  →  api()  →  Laravel
tasks.tsx  use-tasks.ts  tasks-api.ts    lib/api.ts
```

| Part | Does | Does not |
|---|---|---|
| Screen | puts components together, keeps small UI state (text in a box, open or closed) | call the API |
| Hook | loads and changes data, handles errors | draw anything |
| Feature API file | one function per endpoint, with types | keep state |
| `api()` | adds the token, timeout, error messages | know about features |

## Rules

1. **Screens never call the API.** They use a hook.
2. **All API calls go through `api()`** in `src/lib/api.ts`. Never use `fetch` directly.
3. **A feature does not import from another feature.** Shared code goes in `components/`, `hooks/` or `lib/`. Only exception: every feature may use the login session from `auth`.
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

1. Design and plan in `docs/planning/`
2. Laravel endpoint, and its row in the hub's `docs/api/README.md`
3. `src/features/<name>/`: API file, then the hook, then components
4. The screen in `src/app/`
5. Tests, and a doc in `docs/features/`

## Who checks what

| Rule | Checked by |
|---|---|
| Types, ESLint rules | git hook and CI |
| Commit message | git hook |
| Everything else on this page | you, when reading the PR |
