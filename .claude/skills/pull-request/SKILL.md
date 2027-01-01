---
name: pull-request
description: Write the title and description of a pull request for the BrainHub phone app. Use whenever creating a PR, suggesting PR text, or reviewing a PR description in this repo (feat/<name> → develop, or develop → main).
---

# Pull requests for the BrainHub app

## Which PR is it?

| PR | When | Version and `CHANGELOG.md` |
|---|---|---|
| `feat/<name>` → `develop` | a bigger feature is finished | not needed |
| `develop` → `main` | a release, the step before the APK build | needed when the app changed: see `docs/workflow/releases.md` |

- Nothing else goes into `main`. Small fixes go straight to `develop`, without a PR.
- Merge with **Create a merge commit**, never squash (squashing makes `main` and `develop` drift apart).

## Check first

Say what is missing, and fix it with the user before giving the PR text.

- [ ] Everything is committed and pushed: `git status`, `git log origin/<branch>..<branch>`
- [ ] `docs/how-it-works/` shows how each changed feature works now, and the `TODO.md` of the feature is up to date
- [ ] `npx tsc --noEmit` and `npx expo lint` pass
- [ ] Only for `main`: the new version is at the top of `CHANGELOG.md` and in `app.json`, `package.json` and `package-lock.json`, all on `origin/develop`
- [ ] Only for `main`: if the app needs a new or changed API, that `brainhub-web` version is live. Ask the user, git cannot show it

## How to write it

1. Read what the PR contains, not what you remember. `<base>` is `develop` or `main`, `<branch>` is what you merge into it:
   ```bash
   git fetch origin
   git log --oneline origin/<base>..origin/<branch>
   git diff --stat origin/<base>...origin/<branch>
   ```
2. Write the **title** (rules below).
3. Write the **description** with the sections of `.github/pull_request_template.md`, in that order.
4. Give the title and the description as two separate copy-paste blocks, and say which base and branch to choose. The user opens the PR.

## Title

Same format as a commit subject (see `docs/workflow/git-hooks.md`): `<type>(<optional scope>): <subject>`, imperative, lowercase, no period, at most 72 characters.

- One topic: use that commit's type and scope (`feat(habits): add week sheet and manage screen`).
- Several topics: use the most important type and list the main topics (`feat: add habits, today card and docs`). If it gets longer than 72 characters, name the top 3.

## Description sections

| Section | Content |
|---|---|
| **Summary** | 1-2 sentences: what changes for the user or the project, and why |
| **Changes** | one bullet per area, bold label first (`**Habits:**`, `**Today:**`, `**Build:**`, `**Docs:**`). Describe behaviour, not file names |
| **Before building** | the `brainhub-web` version it needs, `app.json` / `eas.json` changes, new native packages (a new APK, not just Expo Go), environment variables (names only), as `- [ ]` items. "Nothing" if none |
| **How to test** | numbered steps on the phone: which tab to open, what to tap, what you should see. Include light and dark theme when the look changed |
| **Checklist** | keep the template's three items and tick the ones that are true |

## Rules

- Every bullet must match a real commit in `origin/<base>..origin/<branch>`. Do not mention work that is not in the PR.
- Say it when a new APK is needed. Never start an EAS build without asking: free builds are limited.
- Never put secret values (tokens, passwords) or personal emails in the title or description.
- Keep it short: a reviewer should understand it in one minute.

## Example

Title:
```
feat(habits): add week sheet, manage screen and today card
```

Description:
```markdown
## Summary
Tick habits on the phone, with the same data as on the website.

## Changes
- **Habits:** a sheet for this week with a box for every day, and older weeks to look at
- **Manage habits:** add, edit and delete, with UNDO after a swipe
- **Today:** a card with today's habits
- **Docs:** `docs/how-it-works/habits/` with screenshots

## Before building
- [ ] `brainhub-web` v0.4.0 or newer is live

## How to test
1. Open the Habits tab and tap the box of today: it shows a tick
2. Open the Today tab: the same habit is ticked
3. Open Habits on the website: the tick is there too

## Checklist
- [x] Commit messages follow Conventional Commits
- [x] Docs updated (`docs/`) if setup, deploy, workflow or a feature changed
- [x] No secrets, keys or personal emails in code, docs or this description
```
