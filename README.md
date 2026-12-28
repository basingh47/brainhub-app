# BrainHub app

The phone app of BrainHub, my personal app for organising life. Built with **Expo** (React Native + TypeScript). All data comes from the Laravel API in [`brainhub-web`](https://github.com/basingh47/brainhub-web).

## What works

| Tab | Status |
|---|---|
| Login and Profile | ✅ Log in, stay logged in, log out |
| Tasks | ✅ Add, tick, delete with UNDO |
| Today | Cards that open the other tabs, no data yet |
| Routine, Countdown | ⬜ Empty |

There is no app release yet. Order and plans: [roadmap](https://github.com/basingh47/brainhub/blob/main/docs/roadmap.md).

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
| `src/components/` | Parts used by screens |
| `src/hooks/`, `src/context/` | Data and logic: tasks, login session, theme |
| `src/lib/` | API calls, storage on the phone |
| `src/constants/` | Colours |

## Docs

- [How the features work](docs/features/README.md)
- [Start the project](docs/setup/development/start-project.md)
- [Troubleshooting: QR code and tunnel](docs/setup/development/troubleshooting.md)
- [Build an APK (Android)](docs/setup/build/build-apk.md)
- [Git, hooks and CI](docs/workflow/README.md)
- [Designs](docs/planning/README.md)
