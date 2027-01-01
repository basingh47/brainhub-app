# Planning

Designs for the app, made **before** building. How a built feature works now: [features/](../features/README.md). The full plans live in the [BrainHub hub](https://github.com/basingh47/brainhub/tree/main/docs/planning).

## Folders

Every feature has a folder, with one folder inside for each version of its design. `brainhub-web` works the same way:

```
planning/habits/
├── TODO.md           in progress, to do and completed, for all versions
├── v1/
│   ├── README.md     the design
│   └── ui-images/    pictures of the screens
└── v2/               the next big change, made when you plan it
```

- `v1`, `v2` count the versions of **one feature**, with the same number as in the hub. `v0.2.0` is a release of the **whole app** ([CHANGELOG.md](../../CHANGELOG.md)).
- Update `TODO.md` in the same PR as the code: move a finished item to "Completed", with its release.
- Keep an old version as it is. A new design goes in a new folder.

## Designs

| Design | Release | Status | Doc | To do |
|---|---|---|---|---|
| Authentication v1 | v0.1.0 | Done | [authentication/v1/](authentication/v1/README.md) | [TODO.md](authentication/TODO.md) |
| Daily tasks v1 | v0.1.0 | Done | [daily-tasks/v1/](daily-tasks/v1/README.md) | [TODO.md](daily-tasks/TODO.md) |
| Day count v1 | v0.1.0 | Done | [day-count/v1/](day-count/v1/README.md) | [TODO.md](day-count/TODO.md) |
| Day count v2 | – | Draft | [day-count/v2/](day-count/v2/README.md) | [TODO.md](day-count/TODO.md) |
| Habits v1 | v0.2.0, improvements v0.3.0 | Done | [habits/v1/](habits/v1/README.md) | [TODO.md](habits/TODO.md) |
