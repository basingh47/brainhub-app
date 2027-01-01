# Authentication: logic

The **session** is the token and the user (`id`, `name`, `email`). `SessionProvider` in [`session.tsx`](../../../src/features/auth/session.tsx) keeps it and lies around the whole app. Any screen or hook reads it with `useSession()`:

| Value | Meaning |
|---|---|
| `isLoading` | `true` while the saved session is being read at app start |
| `user` | the user, or `null` when logged out |
| `token` | goes with every API call, or `null` when logged out |
| `logIn(email, password)` | logs in. Throws an `ApiError` when the API says no |
| `logOut()` | logs out |

## Rules

| Rule | Where |
|---|---|
| Logged out: only the login screen exists. Logged in: only the tabs | `Stack.Protected` in [`_layout.tsx`](../../../src/app/_layout.tsx) |
| Logged in means: there is a user in the session | `isLoggedIn` in `_layout.tsx` |
| Only a `401` ends the session by itself. No internet or a server error does not | `restore()` in `session.tsx`, and [`use-api-error.ts`](../../../src/hooks/use-api-error.ts) |
| Email and password must be filled in. The app removes spaces around the email, not around the password | `handleLogin()` in [`login.tsx`](../../../src/app/login.tsx) |
| The password is never saved on the phone | [`session-storage.ts`](../../../src/features/auth/session-storage.ts) saves only token and user |

## What happens when the app starts

1. `SplashScreen.preventAutoHideAsync()` in `_layout.tsx` keeps the splash screen.
2. `restore()` in `SessionProvider` reads the saved session with `loadSession()`.
3. `isLoading` becomes `false`. `RootNavigator` hides the splash screen and shows the tabs, or the login screen when nothing was saved.
4. If there was a session, `restore()` checks the token with `GET /user`. You can already use the app.
5. **The token works:** nothing changes. The name and email in the answer are not used.
6. **`401`:** see [below](#what-happens-when-the-token-no-longer-works).
7. **Any other error, or no internet:** you stay logged in.

This check runs only when the app really starts, not when it comes back from the background.

## What happens when you log in

1. **Log in** calls `handleLogin()`. An empty field shows a message, and nothing is sent.
2. It removes the old error and calls `logIn()`.
3. `logIn()` sends `POST /login` with the email, the password and the model name of the phone.
4. `saveSession()` saves the answer on the phone.
5. `setSession()` changes the state. `user` is not `null` any more, so `_layout.tsx` opens the tabs. No code goes to another screen itself.
6. **It failed:** `handleLogin()` shows the message of the `ApiError`, and you stay on the login screen.

## What happens when you log out

1. **Log out** on the Profile tab calls `logOut()`.
2. `clearSession()` deletes the session from the phone.
3. `setSession(null)`: `_layout.tsx` shows the login screen.
4. `POST /logout` deletes the token on the server. The app does not wait for it on the screen, and ignores an error.

Only this phone is logged out. The website and other phones stay logged in.

## What happens when the token no longer works

A token does not expire, but it can be deleted on the server. Then the API answers `401`. The app can notice this in two places:

| Where | What it does |
|---|---|
| The check at app start, `restore()` | reads the saved session again. If it still has the same token, it deletes the session and shows the login screen. If not, you logged out or in again meanwhile, and it does nothing |
| Any call of tasks, habits or day count, `handleError()` in `use-api-error.ts` | calls `logOut()`, the same as the button |

You see the login screen, without a message.

## What happens without internet

| When | What happens |
|---|---|
| App start, logged in before | the tabs open. Name and email show on the Profile tab, but the lists cannot load |
| Log in | not possible: "Cannot reach BrainHub. Check your internet connection." |
| Log out | the phone is logged out. The token stays on the server, because the app has forgotten it and does not try again |

## What the app keeps

| Where | What |
|---|---|
| Memory | the session, in `SessionProvider`. Email, password and error, in the login screen |
| Saved on the phone | the session as JSON, with the key `session` |
| Only on the server | the password (as a hash), and the list of tokens |

How it is saved, in `session-storage.ts`:

| Function | Phone | Web (only while developing) |
|---|---|---|
| `loadSession()` | `SecureStore.getItemAsync` | `localStorage.getItem` |
| `saveSession()` | `SecureStore.setItemAsync` | `localStorage.setItem` |
| `clearSession()` | `SecureStore.deleteItemAsync` | `localStorage.removeItem` |

`expo-secure-store` saves it encrypted. `localStorage` is not encrypted.

## Special cases

| Case | What happens |
|---|---|
| The saved session cannot be read | `loadSession()` returns `null`: you log in again |
| Double tap on **Log in** | sent once: the button is off while it sends |
| Slow answer | after 15 seconds it counts as no internet |
| The phone does not tell its model | the app sends the name of the system: `android`, `ios` or `web` |
| Name or email changed on the server | the app shows the old one until you log in again |

## Why it works this way

- **Open first, check later:** the app opens fast, and also without internet.
- **Splash screen until the session is read:** otherwise the login screen would show for a moment, also when you are logged in.
- **Delete on the phone first, then on the server:** a log out always works, also without internet.
- **A token and not a cookie:** [explained in the website docs](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/authentication/logic.md).

## Be careful

- **Do not log out on every error.** Only `401` means that the token is dead.
- **`User` and `SavedSession` are also the shape on the phone.** After an update, the app still reads sessions saved by the old version. `loadSession()` does not check the fields.
- **`useSession()` works only inside `SessionProvider`.** Outside it throws an error.
- **A change of `token` or `logOut` loads the lists again:** `load()` in `useApiList` depends on both.
- **New private screens** go inside `(tabs)`, or inside the `Stack.Protected` for logged-in users.
