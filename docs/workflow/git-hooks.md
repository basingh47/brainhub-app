# Git hooks, commits and PRs

Same rules as `brainhub-web`, so both repos work the same way.

## Git hooks

Scripts in `.githooks/` that Git runs by itself on `git commit`.

| Hook | Runs | Does | On failure |
|---|---|---|---|
| `pre-commit` | before the commit is made | 1. **ESLint** auto-fixes the staged `.ts/.tsx/.js/.jsx` files and re-stages the fixes. 2. **TypeScript** (`tsc --noEmit`) type-checks the whole app | commit blocked, your changes stay staged |
| `commit-msg` | after you write the message | checks the first line is a Conventional Commits subject (copied from `brainhub-web`) | commit blocked, fix the message and commit again |

### Turn them on (once per clone)

Git does not use `.githooks/` until you tell it to:

```bash
git config core.hooksPath .githooks
```

Check: `git config core.hooksPath` prints `.githooks`.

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

- Work on `develop`. `main` only gets changes through a PR from `develop`. Never commit to `main`.
- PR title: same format as a commit subject.
- PR description: sections from `.github/pull_request_template.md` (Summary, Changes, Before building, How to test, Checklist). GitHub fills it in when you open a PR.
- Merge with **Create a merge commit**, never squash.
- After merging, bring GitHub's merge commit back to `develop`: `git switch develop && git merge main && git push`.
