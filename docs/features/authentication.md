# Feature: authentication

| | |
|---|---|
| Status | Merged in `main` (2026-12-28), not in an app release yet |
| Plan | [design](../planning/authentication/README.md); full plan in the [BrainHub hub](https://github.com/basingh47/brainhub/blob/main/docs/planning/authentication/v1/plan.md) |
| Last updated | 2026-12-30 |

## What it does

You log in with the same email and password as on the website, and stay logged in after closing the app. The Profile tab shows your name and email, and has the "Log out" button. There is no sign-up: accounts are created with a command in `brainhub-web`.

![Login screen and Profile tab](images/authentication.png)

Left to right: the login screen, the Profile tab.

## How it works

| File | Job |
|---|---|
| `src/app/_layout.tsx` | Decides what you see: logged out → login screen, logged in → tabs |
| `src/app/login.tsx` | The login form |
| `src/app/(tabs)/profile.tsx` | Name, email, "Log out" |
| `src/features/auth/session.tsx` | The login session: `user`, `token`, `logIn`, `logOut`. Use it in any screen with `useSession()` |
| `src/features/auth/session-storage.ts` | Saves, reads and deletes the session on the phone |
| `src/lib/api.ts` | Sends every API call and turns errors into messages |

- **Log in:** `POST /login` with email, password and the phone's model name. The answer (`token` and `user`) is saved on the phone, and the tabs open by themselves.
- **App start:** the splash screen stays until the saved session is read. The app opens at once, also without internet, and then checks the token with `GET /user`. Only a `401` logs you out.
- **Log out:** the session is deleted from the phone first, then the token on the server (`POST /logout`). Without internet you are still logged out on the phone, but the token stays on the server.
- **Storage:** `expo-secure-store` (encrypted). The web version, only used while developing, uses `localStorage`.

## Messages

| When | Message |
|---|---|
| Email or password is empty | Enter your email and password. |
| Wrong email or password (`422`) | The message from Laravel: Email or password is wrong. |
| More than 5 logins in a minute (`429`) | Too many tries. Wait a minute and try again. |
| No answer within 15 seconds, or no internet | Cannot reach BrainHub. Check your internet connection. |

## Configuration

| Variable | Purpose |
|---|---|
| `EXPO_PUBLIC_API_URL` | Address of the API, ending in `/api`. See [The API address](../setup/development/start-project.md#the-api-address-env) |

## Tests

None yet: this repo has no test setup. Check by hand: log in, close and reopen the app (still logged in), log out, try a wrong password.

## Known limitations

- A forgotten password cannot be reset, not in the app and not on the website.
- A name or email changed on the server only shows after logging in again.
