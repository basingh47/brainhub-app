# Day count v2: design

| | |
|---|---|
| Status | Draft, nothing built yet. What to do: [TODO.md](../TODO.md) |
| Decisions and colours | [BrainHub hub: day count v2 design](https://github.com/basingh47/brainhub/blob/main/docs/planning/day-count/v2/design.md) |
| API, reminders and steps | [BrainHub hub: day count v2 plan](https://github.com/basingh47/brainhub/blob/main/docs/planning/day-count/v2/plan.md) |

This folder holds the **design** for this repo. The decisions live in the hub; this copy shows what to build here.

## App design

![App design](ui-images/design-app.png)

| Part | What is new |
|---|---|
| **List** | Up to 3 pinned dates at the top, large and with a coloured border. They are not repeated in the sections below |
| **Cards** | The number has the colour of the date. 📌 = pinned, 🔔 = has a reminder |
| **Add and edit sheet** | Live preview at the top, 8 colours, "Pin to top", "Reminder" |
| **Reminder** | Every day or on a date, with a time. The phone sends it as a local notification |
| **Today tab** | "Coming up" shows the same next 3 dates as now, the number in its colour |

States to build: nothing pinned, 1 to 3 pinned, 4th pin (error), preview loading or without internet, reminder off / every day / on a date, notifications not allowed, light and dark.

## The other platform

For reference, so web and app stay alike:

![Website design](ui-images/design-web.png)
