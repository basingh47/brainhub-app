# Authentication: API calls

The endpoints themselves (fields, rules, errors) are explained in [the website docs](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/authentication/api.md). Here: how the app uses them.

All three calls are in [`session.tsx`](../../../src/features/auth/session.tsx). This feature has no own API file.

| Function | Call | When |
|---|---|---|
| `logIn()` | `POST /login` with `email`, `password`, `device_name` | **Log in** |
| `restore()` | `GET /user` with the token | the app starts and a session was saved |
| `logOut()` | `POST /logout` with the token | **Log out**, or a `401` in another feature |

The address in front of each path is [`EXPO_PUBLIC_API_URL`](README.md#configuration). The token goes in the header `Authorization: Bearer <token>`; `api()` in [`api.ts`](../../../src/lib/api.ts) adds it. More about `api()`: [Shared logic](../README.md#shared-logic).

## Types

In [`session-storage.ts`](../../../src/features/auth/session-storage.ts):

| Type | Fields | Used for |
|---|---|---|
| `User` | `id`, `name`, `email` | name and email on the Profile tab. `id` is not used |
| `SavedSession` | `token`, `user` | the answer of `POST /login`, saved on the phone as it is |

`ApiError` in `api.ts` has a `message` to show to the user, and a `status`: the HTTP code, or `0` when there was no answer.

## After the answer

| Call | It works | It fails |
|---|---|---|
| `POST /login` | the session is saved, the tabs open | a message on the login screen |
| `GET /user` | nothing | `401`: logged out. Anything else: nothing |
| `POST /logout` | nothing, you already see the login screen | nothing |

## Messages

The first message is from [`login.tsx`](../../../src/app/login.tsx). All others come from `api()`, so other features show them too.

| When | Message |
|---|---|
| Email or password is empty | Enter your email and password. |
| Wrong email or password (`422`) | The message from Laravel: Email or password is wrong. |
| Another wrong field (`422`), like an email without @ | The message from Laravel |
| More than 5 logins in a minute (`429`). Right ones count too | Too many tries. Wait a minute and try again. |
| No answer within 15 seconds, or no internet | Cannot reach BrainHub. Check your internet connection. |
| `EXPO_PUBLIC_API_URL` is not set | The API address is missing (EXPO_PUBLIC_API_URL). |
| Any other error, like `500` | Something went wrong. Please try again. |
