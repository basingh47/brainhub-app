# Authentication: UI

## Screens

| Screen | Opens with | File |
|---|---|---|
| Login | the app, when you are logged out | [`login.tsx`](../../../src/app/login.tsx) |
| Profile tab | "Profile" in the bar at the bottom | [`profile.tsx`](<../../../src/app/(tabs)/profile.tsx>) |

You see either the login screen or the tabs, never both. Why: [logic.md](logic.md#rules).

## Login

<img src="images/page.png" alt="Login screen with email, password and the Log in button" width="300">

| Part | Shows | A tap does |
|---|---|---|
| Logo | the logo and "BrainHub" | |
| Title | "Welcome back", below it "Log in to continue to your day." | |
| Email | empty box. Opens the keyboard for emails, without capitals or correction | |
| Password | empty box, the text is hidden. There is no button to show it | |
| Error | red text, only after something went wrong | |
| **Log in** | purple button | logs in. "Done" on the keyboard in the password box does the same |

- The phone can fill in a saved email and password (`autoComplete`).
- The form moves up when the keyboard opens.
- After a log in, the tabs open by themselves.

## Profile tab

<img src="images/profile.png" alt="Profile tab with name, email and the Log out button" width="300">

| Part | Shows | A tap does |
|---|---|---|
| Title | "Profile" | |
| Name | your name | |
| Email | your email | |
| **Log out** | red text in a box | logs out at once, without asking |

The name and email come from the saved session, so this tab needs no internet and has no loading state. You cannot pull it down.

## States

| State | What you see |
|---|---|
| App starts | the splash screen, until the saved session is read |
| Logging in | the button is a little paler, says "Logging in…" and does not react |
| Log in failed | a red message above the button. Email and password stay. All texts: [Messages](api.md#messages) |
| Dark theme | follows the phone. The **Log in** button keeps the same purple |

## Shared parts

The Profile tab uses [`Screen`](../../../src/components/screen.tsx), see [Shared parts](../README.md#shared-parts). The login screen has its own frame, because it is not a tab. Colours come from [`brand.ts`](../../../src/constants/brand.ts). Only the **Log in** button has its own colours in `login.tsx`.
