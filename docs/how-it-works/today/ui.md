# Today: UI

## Screens and sheets

| Screen or sheet | Opens with | File |
|---|---|---|
| Today tab | the start of the app when you are logged in, or "Today" in the bar at the bottom | [`index.tsx`](<../../../src/app/(tabs)/index.tsx>) |

It has no sheets or windows.

## Today tab

<img src="images/page.png" alt="Today tab with the cards Today's tasks, Today's habits and Coming up" width="300">

| Part | Shows | A tap or swipe does |
|---|---|---|
| Title | "Good morning", "Good afternoon" or "Good evening" ([rule](logic.md#rules)). Without your name | |
| Date | today on the phone, like "Friday 1 January" | |
| 3 cards | below each other: tasks, habits, coming up | see below |
| Whole screen | | pull down: refreshes all 3 cards |

Each card starts with a line: a dot in the colour of the feature, the title, and "See all ›". A tap anywhere on this line opens the tab.

### Card "Today's tasks"

Purple dot. The line opens the Tasks tab.

| Part | Shows | A tap does |
|---|---|---|
| Counts | "3 left · 0 done". "Left" counts all open tasks, also those not in the card | |
| Progress bar | done ÷ all tasks in the list | |
| Box of a task | the 3 newest open tasks. Ticked tasks are not in the card | ticks it. The task leaves the card, and the next open task takes its place |
| Title of a task | at most 2 lines | opens the Tasks tab. It does not open the edit window |

### Card "Today's habits"

Green dot. The line opens the Habits tab.

| Part | Shows | A tap does |
|---|---|---|
| Counts | "1 left · 1 done". A habit with ✗ is in neither number | |
| Progress bar | habits with ✓ ÷ all habits in the card | |
| A habit | **all** habits of today, in your own order. Name on at most 2 lines | on the box or the name: changes the habit |

| Box | Means | After a tap |
|---|---|---|
| empty | no answer yet | ✓ |
| ✓ on green, name grey with a line through it | done | ✗ |
| ✗ on red | not done, you said so yourself | empty |

### Card "Coming up"

Orange dot. The line opens the Day count tab. The rows are only to read: a tap does nothing.

| Part | Shows |
|---|---|
| Emoji | the one of the date, or 📅 |
| Name | at most 2 lines |
| Time left | "Today 🎉", one number with a word like "5 days", or short units like "1m 6d". It follows the format chosen for the date |

## States

| Card | When | Shows |
|---|---|---|
| All | loading the first time | a small spinner in each card |
| All | loading failed | the error and **Try again** in that card. The other cards still work |
| All | a refresh failed | the old data stays, with the error and **Try again** below it |
| Tasks, habits | saving a tap failed | the change is taken back, with the error and **Try again** below. **Try again** loads the card again, it does not repeat the tap |
| Today's tasks | no open tasks, none completed today | "Nothing to do yet." |
| Today's tasks | all ticked | counts, full bar and "All done for today 🎉" |
| Today's habits | no habits at all | "No habits yet." |
| Today's habits | habits, but none for today | "No habits planned today." |
| Today's habits | all ✓ | "All done for today 🎉" above the habits. They stay, so you can correct a tap. With one ✗ this text does not show |
| Coming up | no date today or later | "No dates coming up." |

- **No internet:** each card shows "Cannot reach BrainHub. Check your internet connection." The other error texts are in [daily tasks](../daily-tasks/api.md#after-the-answer); they are the same for every feature.
- **Refreshing:** a pull shows the spinner at the top until all 3 cards have an answer. When you open the tab it refreshes without a spinner.
- **Dark theme:** follows the setting of the phone.

<details>
<summary>Picture: dark theme</summary>

<img src="images/dark.png" alt="Today tab in the dark theme" width="300">

</details>

## Shared parts

| Component | Used for |
|---|---|
| [`Screen`](../../../src/components/screen.tsx) | background, title, date, and pull to refresh |
| [`DashboardCard`](../../../src/components/dashboard-card.tsx) | the frame of each card. Only Today uses it |
| [`ProgressBar`](../../../src/components/progress-bar.tsx) | the bar on the cards of tasks and habits |

More: [Shared parts](../README.md#shared-parts).

**Screen readers:** the top line of a card is a link, "Today's tasks, see all". Tasks and habits are checkboxes with their name; a habit with ✗ says "Gym, not done".
