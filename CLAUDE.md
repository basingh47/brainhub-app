@AGENTS.md

# BrainHub app rules

Phone app for BrainHub, a personal app for tasks, habits, day counts and finance. Expo (React Native, TypeScript). All data comes from the Laravel API in the separate `brainhub-web` repo; there is no other backend.

## The three repos

| Repo | Folder | What it holds |
|---|---|---|
| Hub | `../` | docs for web **and** app: goal, roadmap, decisions, API list (`../docs/api/`), full feature plans (`../docs/planning/`) |
| Web | `../brainhub-web/` | website, API and database (Laravel) |
| App | `./` (this repo) | phone app. `docs/planning/` here only has the app design |

- **Order of a feature:** hub plan → web → app → hub roadmap. Web goes live before the app release that needs it.
- **Before using an endpoint**, check it in `../brainhub-web/docs/features/` and `../docs/api/`.
- **Before changing files in another repo**, read its `CLAUDE.md`. Suggest separate commits for each repo.

## Working with the user

- The user is learning. Explain one small step at a time (what and why) in simple English, and let them write the code. Make code changes yourself only when they ask for it.
- The user commits and pushes: suggest the commands instead of running them.

## Code

Read `docs/workflow/code-rules.md` before writing or reviewing code. The most important rules:

- Screen → hook → feature API file → `api()`. Screens never call the API; never use `fetch` directly.
- New feature code goes in `src/features/<name>/`. `src/app/` holds only screens and navigation. Do not move files as part of another change.
- A feature does not import from another feature (exception: the login session).
- No hardcoded colours: use `useBrandColors()` from `src/constants/brand.ts`, with a value for light and dark.
- Every tab has the same text sizes, side space and maximum width: use `layout` from `src/constants/layout.ts`, never your own numbers for these. To change a size, change it there, so all tabs change together.
- Scrolling must never open Delete: use the shared `SwipeToDelete`, never the library's `Swipeable` (ESLint checks this).
- No `any`. Handle loading, empty and error states.
- Keep it simple: no new package, abstraction or shared component without a need today.

Before saying a change is done, run `npx tsc --noEmit` and `npx expo lint`, and report the result.

## Git

- Small fixes on `develop`; bigger work on a branch (`feat/<name>`, `refactor/<name>`) created from `develop` and merged back with a PR. `main` only receives PRs from `develop`. Never commit to `main`.
- Commits and PR titles: Conventional Commits, `<type>(<optional scope>): <subject>`: imperative, lowercase, no trailing period, at most 72 characters.
- PR description: the sections of `.github/pull_request_template.md`. Merge with **Create a merge commit**, never squash. Use the `pull-request` skill in `.claude/skills/` for every PR text.
- Releases: every `develop` → `main` PR that changes the app needs a version, a `CHANGELOG.md` entry, a tag and a GitHub release. Steps: `docs/workflow/releases.md`. Before you give the text for a PR to `main`, check that `CHANGELOG.md` on `origin/develop` has the new version.
- Details: `docs/workflow/git-hooks.md` (hooks, commits, PRs) and `docs/workflow/ci.md`.

## Docs

- Start at `docs/README.md`. Update the matching doc in the same PR as the code, and add new docs to the `README.md` index of their folder.
- **Design of a feature:** `docs/planning/<feature-name>/v1/README.md` (`v2` for the next big change), pictures in `ui-images/` next to it. When work starts or is finished, update `docs/planning/<feature-name>/TODO.md`.
- **Feature docs** (`docs/features/`) show only how the app works **now**. Check the code first, replace old information, and take new pictures when a screen changed. Future ideas go in `docs/planning/`, history in `CHANGELOG.md`.
- **Before every release**, check the feature doc of every feature changed since the last tag against the code, before writing the `CHANGELOG.md` entry.
- Docs about both web and app belong in the hub repo (the parent folder `BrainHub/docs/`), including the API list and the roadmap.

## Never

- Put secrets, tokens or personal emails in code, docs, commits or PRs. `EXPO_PUBLIC_` values are readable by anyone who has the app.
- Commit `.env`.
- Start an EAS build without asking: free builds are limited.
