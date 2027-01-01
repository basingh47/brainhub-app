# Daily tasks: API calls

The endpoints themselves (fields, rules, errors) are explained in the website repo: [daily tasks API](https://github.com/basingh47/brainhub-web/blob/main/docs/how-it-works/daily-tasks/api.md). All endpoints of the product: [API list in the hub](https://github.com/basingh47/brainhub/blob/main/docs/api/README.md). Here: how the app uses them.

The functions are in [`tasks-api.ts`](../../../src/features/tasks/tasks-api.ts). They all go through `api()`, with the login token ([Shared logic](../README.md#shared-logic)). Paths start after `EXPO_PUBLIC_API_URL`, which ends in `/api`.

| Function | Call | When |
|---|---|---|
| `getTasks()` | `GET /tasks` | the Tasks or Today tab opens, the app comes back to one of them, pull to refresh, **Try again** |
| `addTask()` | `POST /tasks` with `title` | **+** or "Done" on the keyboard |
| `updateTask()` | `PATCH /tasks/{id}` with `is_done` | a tap on the box, here or on the Today tab |
| `updateTask()` | `PATCH /tasks/{id}` with `title` | **Save** in the edit window, if the title changed |
| `deleteTask()` | `DELETE /tasks/{id}` | when the UNDO time is over, see [logic.md](logic.md#what-happens-when-you-delete-a-task) |

The app never sends `title` and `is_done` together.

## Types

```ts
type Task = { id: number; title: string; is_done: boolean; created_at: string };
```

| Field | Used for |
|---|---|
| `id` | the address of the call, and to find the task in the list |
| `title` | the text |
| `is_done` | open or ticked |
| `created_at` | not used in the app |

The answers are inside `data`. The functions take it out, so the hook gets a `Task` or a `Task[]`. `deleteTask()` gives nothing back.

## After the answer

What changes on the screen when it works: [logic.md](logic.md).

| Problem | The user sees |
|---|---|
| No internet, or no answer in 15 seconds | "Cannot reach BrainHub. Check your internet connection." |
| `401` | the login screen |
| `404` on a delete | nothing: the task was already deleted |
| `422` | the message of Laravel, like "The title field is required." The app checks the title first, so this is rare |
| `429` | "Too many tries. Wait a minute and try again." |
| Everything else, also `403`, `404` on a change, and `500` | "Something went wrong. Please try again." |

Where the error shows: [ui.md](ui.md#states). It goes away when a load works, or when you start the next save or delete.
