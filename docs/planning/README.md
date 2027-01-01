# Planning

Plans for the app that are not finished yet. What works today is in [how-it-works/](../how-it-works/README.md), and what each release brought is in [CHANGELOG.md](../../CHANGELOG.md).

**The website and the API are built first**, so the full plan (why, rules, database, API) is in [`brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/planning/README.md). Here is only what the app needs: screens and tasks.

## Folders

Every feature has a folder with two folders inside, the same as in `brainhub-web`:

```
planning/habits/
├── next-version/     what we build next
│   ├── README.md     the design for the app, with a link to the full plan
│   ├── TODO.md       the tasks for the app
│   └── new-ui/       pictures of the screens we will build
└── later/
    └── README.md     ideas, not decided yet
```

- Pictures of the UI **now** are in `how-it-works/<feature-name>/images/`, never here.
- `later/` has only `.md` files with ideas: no pictures and no `TODO.md`. Those are made when the idea is chosen.
- Tick tasks in `TODO.md` in the same PR as the code.
- **No version number in the folder name.** The number is chosen at the release. The table below has the order, one feature for each release.
- **After the release:** update the docs in `how-it-works/`, then delete `next-version/`. Git keeps the old plan.

Start from [`_template.md`](_template.md).

## Plans

| Order | Next version | Status | Design | To do | Later |
|---|---|---|---|---|---|
| 1 | Daily tasks: today first, own order, reminder | Draft | [design](daily-tasks/next-version/README.md) | [TODO.md](daily-tasks/next-version/TODO.md) | [ideas](daily-tasks/later/README.md) |
| 2 | Today: order, reminder and completed tasks on the card | Draft | [design](today/next-version/README.md) | [TODO.md](today/next-version/TODO.md) | [ideas](today/later/README.md) |
| 3 | Habits: reminder | Draft | [design](habits/next-version/README.md) | [TODO.md](habits/next-version/TODO.md) | [ideas](habits/later/README.md) |
| 4 | Day count: preview, colour, pin, reminder | Draft | [design](day-count/next-version/README.md) | [TODO.md](day-count/next-version/TODO.md) | [ideas](day-count/later/README.md) |
| 5 | Authentication: app logins end after 90 days | Draft | [design](authentication/next-version/README.md) | [TODO.md](authentication/next-version/TODO.md) | [ideas](authentication/later/README.md) |

Status values: `Draft` → `Approved` → `In progress` → `Done` (or `Dropped`).
