# Feature: authentication

| | |
|---|---|
| Status | In the app since v0.1.0 |
| Next | [plan for the next version](../../planning/authentication/next-version/README.md) |
| Last checked against the code | 2027-01-01 |

| Doc | Answers |
|---|---|
| [ui.md](ui.md) | What is on the login screen and the Profile tab? |
| [logic.md](logic.md) | How does the session work, step by step? |
| [api.md](api.md) | Which API calls does it make, and which messages can show? |

## What you can do

You log in with the same email and password as on the website, and stay logged in after closing the app.

| To | Do this |
|---|---|
| Log in | Type email and password, tap **Log in** |
| See your name and email | Open the Profile tab |
| Log out | Profile tab, **Log out** |

There is no sign-up: accounts are made with [a command in `brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/authentication/logic.md).

<img src="images/page.png" alt="Login screen with email, password and the Log in button" width="300">

## Files

| File | Job |
|---|---|
| [`_layout.tsx`](../../../src/app/_layout.tsx) | Decides what you see: logged out → login screen, logged in → tabs |
| [`login.tsx`](../../../src/app/login.tsx) | The login form |
| [`profile.tsx`](<../../../src/app/(tabs)/profile.tsx>) | Name, email, **Log out** |
| [`session.tsx`](../../../src/features/auth/session.tsx) | The session: `SessionProvider` and `useSession()` |
| [`session-storage.ts`](../../../src/features/auth/session-storage.ts) | Saves, reads and deletes the session on the phone |
| [`api.ts`](../../../src/lib/api.ts) | Sends every API call and turns errors into messages |
| [`use-api-error.ts`](../../../src/hooks/use-api-error.ts) | Logs out when a call of any feature gets `401` |

## Configuration

| Variable | Purpose |
|---|---|
| `EXPO_PUBLIC_API_URL` | Address of the API, ending in `/api`. How to set it: [The API address](../../setup/development/start-project.md#the-api-address-env) |

Anyone who has the app can read this value, so it must never hold a secret.

## Connected to

| What | How |
|---|---|
| All other features | `useApiList` and `useApiError` take the token and `logOut` from `useSession()`, see [Shared logic](../README.md#shared-logic) |
| [`Screen`](../../../src/components/screen.tsx) | The frame of the Profile tab, see [Shared parts](../README.md#shared-parts) |
| `expo-secure-store` | The encrypted storage of the phone |
| `expo-device` | The model name of the phone, sent at log in |
| API (`brainhub-web`) | Checks the password and makes the token, see [api.md](api.md) |

## Tests

None yet: this repo has no test setup. Check by hand:

- Log in, close the app and open it again: still logged in.
- Log out: the login screen shows.
- Wrong password, and empty fields: the right [message](api.md#messages).
- No internet, then open the app: still logged in.

## Known limitations

- A forgotten password cannot be reset, not in the app and not on the website.
- You cannot change your name, email or password in the app.
- A name or email changed on the server only shows after logging in again.
- When the token stops working, the login screen shows without a reason.
