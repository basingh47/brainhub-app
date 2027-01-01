# Authentication v1: design

| | |
|---|---|
| Status | Built: in the app since v0.1.0. What is done and what is next: [TODO.md](../TODO.md) |
| Full plan | [BrainHub hub: authentication v1 plan](https://github.com/basingh47/brainhub/blob/main/docs/planning/authentication/v1/plan.md) (goal, scope, data, steps) |
| How it works now | [features/authentication.md](../../../features/authentication.md) |

The plan lives in the hub; this copy shows the design for this repo. The mockups were drawn from the screens that are already built.

## App design

![App design](ui-images/design-app.png)

- **Login screen:** logo, email, password, "Log in". No sign-up link.
- **Wrong password:** a red message under the password; the typed text stays.
- **Profile tab:** name, email and "Log out".
- Light and dark theme.

## The other platform

For reference, so web and app stay alike:

![Other design](ui-images/design-web.png)
