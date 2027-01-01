# Authentication, next version: the app

| | |
|---|---|
| Status | Draft |
| Created | 2027-01-01 |
| Needs first | nothing. The website version can go live at any time |
| Full plan | [`brainhub-web`](https://github.com/basingh47/brainhub-web/blob/main/docs/planning/authentication/next-version/README.md): rules, database, API |
| What to do | [TODO.md](TODO.md) |
| How it works now | [how-it-works/authentication/](../../../how-it-works/authentication/README.md) |

**No new screens.** The website gets create account, forgot password and a profile page. In the app, only this changes:

| On the server | What the app does | Ready? |
|---|---|---|
| A login ends after 90 days | the next request gives `401`, and the app goes back to the login screen | yes |
| A new password on the website logs out all phones | the same | yes |
| The email is not confirmed yet | the login screen shows the message of the server: "Confirm your email first." | yes |

The app should say **why** you are logged out. Now the login screen opens without a message.

## Done when

- After my login has ended, I see the login screen with a short reason
