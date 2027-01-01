# BrainHub app release notes

Newest release first. The app has its own version number, separate from the website. Versions are `0.x` while the app is still in development.

## v0.3.0: better habits (2027-01-01)

Say "not done" yourself, and put your habits in your own order.

### New

- **✗ for today:** tap a box again to change it: empty, ✓, ✗, empty. Also on the Today tab
- **Own order:** move a habit with ↑ and ↓ on Manage habits. The website uses the same order

### Changed

- **Older days are locked:** only today and yesterday can be changed. On Monday, that includes last Sunday
- **Editing a habit:** new days count from today, so a new day no longer gets a cross for the past
- A new habit goes to the bottom of the list

### Not included yet

- Reminders for habits
- Using the app without internet
- Creating an account or resetting a forgotten password
- iPhone version and Google Play

### For developers

- Needs `brainhub-web` v0.5.0 or newer on the live site. With an older website, no habit box can be tapped
- No new packages or environment variables
- How it works: [docs/features/habits.md](docs/features/habits.md)

## v0.2.0: habits (2026-12-31)

Tick your habits on your phone. Tasks, habits and day count now all work in the app.

### New

- **Habits:** a sheet for this week, Monday to Sunday. Tap a box to tick it, tap again to untick it
- **Missed days:** a planned day without a tick becomes a cross. You can still tick it until the week is over
- **Old weeks:** look back with the arrows. Old weeks cannot be changed
- **Manage habits:** add, edit and delete habits, and choose their days. Swipe left to delete, with UNDO for 5 seconds
- **Today:** a card with today's habits, where you can also tick them

### Changed

- The "Routine" tab is now called "Habits"

### Security

- Updated the `ws` package to fix a security warning

### Not included yet

- Using the app without internet
- Creating an account or resetting a forgotten password
- iPhone version and Google Play

### For developers

- Needs `brainhub-web` v0.4.0 or newer on the live site, for `/api/habits`
- No new packages or environment variables
- How it works: [docs/features/habits.md](docs/features/habits.md)

## v0.1.0: first app release (2026-12-30)

BrainHub on your phone: your tasks, your dates and a dashboard, with the same data as on the website.

### New

- **Login:** use the same email and password as on the website. You stay logged in after closing the app
- **Today:** a dashboard with your first 3 open tasks and your next 3 dates
- **Tasks:** add, tick, edit and delete tasks. Tasks completed today are in their own section
- **Day count:** add, edit and delete dates. "Days left" counts down to a date, "Days since" counts up from one
- **Swipe left to delete**, with UNDO for 5 seconds
- **Profile:** your name and email, and "Log out"
- **Light and dark:** follows your phone

### Security

- The login is saved encrypted on the phone
- An expired login sends you back to the login screen

### Not included yet

- Routine: the tab is there, but empty
- Using the app without internet
- Creating an account or resetting a forgotten password
- iPhone version and Google Play

### For developers

- Needs `brainhub-web` v0.3.0 or newer on the live site, for `/api/day-counts` and editing a task title
- Environment variable for the build: `EXPO_PUBLIC_API_URL`
- Built with Expo SDK 58 and React Native 0.88
- How it works: [docs/features/](docs/features/README.md)
