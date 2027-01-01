# CI (GitHub Actions)

`.github/workflows/ci.yml` runs the checks on GitHub's computers, so they also run when hooks were skipped (`--no-verify`) or not turned on.

## When it runs

| Event | Why |
|---|---|
| Push to `develop` | See problems right after pushing |
| Pull request into `develop` | See problems in a feature branch before the merge |
| Pull request into `main` | The check branch protection waits for before a merge |

A newer push to the same branch cancels the older run.

## What it checks

| Step | Command | Catches |
|---|---|---|
| Install packages | `npm ci` | Exact versions from `package-lock.json` |
| Lint | `npx expo lint` | Code mistakes and bad patterns (ESLint) |
| Type check | `npx tsc --noEmit` | Wrong types, missing props, typos in names |
| Expo doctor | `npx expo-doctor` | Bad `app.json`, packages that do not match the Expo SDK |
| Bundle check | `npx expo export --platform android` | Import or bundling errors, the same JavaScript bundle the APK contains, **before** spending an EAS build. Nothing is uploaded |
| Security audit | `npm audit --audit-level=high` | High or critical security issues. The known moderate ones in Expo's build tools do not fail it |

## Where to see it

GitHub repo → **Actions** tab, or the ✅ / ❌ next to a commit or PR. Click a red step to read its log.

## When it fails

Run the same command locally (table above), fix it, commit, and push again.

### Passes locally but fails in CI?

CI starts from a **fresh clone**: files that are git-ignored or created by `expo start` do not exist there.

Example we hit: `tsc` failed in CI with `Cannot find module or type declarations for side-effect import of '@/global.css'`. The reason: `expo-env.d.ts` (which loads Expo's types) is git-ignored and only created by `expo start`. The type-check step now creates it first.

To reproduce a CI failure locally, test a clean copy of the last commit:

```bash
mkdir /tmp/ci-copy && git archive HEAD | tar -x -C /tmp/ci-copy
cd /tmp/ci-copy && npm ci && npx tsc --noEmit
```

## Hooks vs. CI

| | Git hooks | CI |
|---|---|---|
| Runs on | your computer, on `git commit` | GitHub, on push / PR |
| Speed | seconds | ~2–3 minutes |
| Can be skipped | yes (`--no-verify`) | no |
| Checks | ESLint, TypeScript, commit message | everything in the table above |

Not in CI on purpose: EAS builds (they use the free monthly build limit; build by hand) and tests (none yet).
