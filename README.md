# BrainHub app

The phone app of BrainHub, my personal app for organising life. Built with **Expo** (React Native + TypeScript). All data comes from the Laravel API in [`brainhub-web`](https://github.com/basingh47/brainhub-web).

## What works

| Tab | Status |
|---|---|
| Login and Profile | ✅ Log in, stay logged in, log out |
| Today | ✅ Dashboard: open tasks, today's habits and next dates |
| Tasks | ✅ Add, tick, edit, delete with UNDO |
| Day count | ✅ Days left and days since |
| Habits | ✅ Week sheet: tick, add, edit, delete with UNDO |

Release notes: [CHANGELOG.md](CHANGELOG.md). Order and plans: [roadmap](https://github.com/basingh47/brainhub/blob/main/docs/roadmap.md).

## Quick start

`brainhub-web` must be running, because the app logs in through it.

```bash
npm install
cp .env.example .env # then set your computer's Wi-Fi address in it
npx expo login
npm run tunnel       # Expo on port 8082, through a tunnel
```

Scan the QR code with **Expo Go**. New computer? Follow [the full setup](https://github.com/basingh47/brainhub/blob/main/docs/setup-new-computer.md).

## Where the code is

| Folder | Holds |
|---|---|
| `src/app/` | Screens; every file is a screen |
| `src/features/` | One folder per feature: login, tasks, habits, day count |
| `src/components/`, `src/hooks/` | Parts and logic shared by several features |
| `src/lib/` | API calls |
| `src/constants/` | Colours and sizes |

## Docs

- [How it works: folders and every feature](docs/how-it-works/README.md)
- [Start the project](docs/setup/development/start-project.md)
- [Troubleshooting: QR code and tunnel](docs/setup/development/troubleshooting.md)
- [Build an APK (Android)](docs/setup/build/build-apk.md)
- [Git, hooks, CI and releases](docs/workflow/README.md)
- [Plans for the next versions](docs/planning/README.md)
