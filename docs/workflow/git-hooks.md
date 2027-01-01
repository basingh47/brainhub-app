# Git hooks, commits and PRs

Same rules as `brainhub-web`, so both repos work the same way.

## Git hooks

Scripts in `.githooks/` that Git runs by itself on `git commit`.

| Hook | Runs | Does | On failure |
|---|---|---|---|
| `pre-commit` | before the commit is made | 1. **ESLint** auto-fixes the staged `.ts/.tsx/.js/.jsx` files and re-stages the fixes. 2. **TypeScript** (`tsc --noEmit`) type-checks the whole app | commit blocked, your changes stay staged |
| `commit-msg` | after you write the message | checks the first line is a Conventional Commits subject (copied from `brainhub-web`) | commit blocked, fix the message and commit again |

### Turn them on

`npm install` turns them on: npm runs the `prepare` script in `package.json` after installing. To do it by hand:

```bash
git config core.hooksPath .githooks
```

Check: `git config core.hooksPath` prints `.githooks`.

### `npx: not found` when committing from VS Code

VS Code's commit button does not read `~/.bashrc`, where nvm adds Node to the `PATH`. The `pre-commit` hook loads nvm itself in that case. If Node is not installed with nvm, commit from a terminal where `node -v` works.

### Skip in an emergency

```bash
git commit --no-verify -m "..."
```

Only when you really must. CI will run the same checks later anyway.

### Run the checks by hand

```bash
npx expo lint          # ESLint
npx tsc --noEmit       # TypeScript
npx expo-doctor        # Expo config and package versions
```

## Commit messages

Format: `<type>(<optional scope>): <subject>`

- **type**: `feat` (new feature), `fix` (bug fix), `docs`, `chore` (setup/config), `refactor`, `style`, `test`, `perf`, `build`, `ci`, `revert`
- **subject**: imperative (`add`, not `added`), lowercase, no period at the end, at most 72 characters in total
- one logical change per commit

| ✅ Good | ❌ Rejected because |
|---|---|
| `feat(home): add coming soon screen` | |
| `docs: add git hooks guide` | |
| `Added stuff.` | no type, uppercase, period |
| `feat: Add page` | uppercase subject |

Messages Git writes itself (`Merge ...`, `Revert "..."`) are allowed.

## Branches and pull requests

- Small fixes: work on `develop`. Bigger features: a `feat/<name>` branch, created from `develop` and merged back with a PR.
- `main` only gets changes through a PR from `develop`. Never commit to `main`.
- PR title: same format as a commit subject.
- PR description: sections from `.github/pull_request_template.md` (Summary, Changes, Before building, How to test, Checklist). GitHub fills it in when you open a PR. Rules, checks and an example: [`.claude/skills/pull-request/SKILL.md`](../../.claude/skills/pull-request/SKILL.md).
- Merge with **Create a merge commit**, never squash.
- After merging a PR into `main`, bring GitHub's merge commit back to `develop`: `git switch develop && git merge main && git push`.

### Automatic branch deletion

Two GitHub settings work together:

| Setting | Where | What it does |
|---|---|---|
| Automatically delete head branches | **Settings → General → Pull Requests** | After a merge, GitHub deletes the PR's source (head) branch, e.g. `feat/daily-tasks` |
| Restrict deletions on `develop` | **Settings → Rules → Rulesets** | Nobody can delete `develop`, not even the automatic deletion |

In a PR from `develop` to `main`, `develop` is the source branch, so GitHub would delete it after the merge. The rule stops that. **Do not remove the rule while automatic deletion is on.**

GitHub only deletes its own copy. Delete your local copy after the merge:

```bash
git switch develop && git pull
git branch -d feat/<name>   # refuses if the work is not merged
git fetch --prune           # forgets branches that GitHub deleted
```

If a branch is deleted by mistake, open its PR and click **Restore branch**.
