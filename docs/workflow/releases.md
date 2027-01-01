# Releases

Every `develop` → `main` PR that changes the app gets a version, release notes, an APK, a tag and a GitHub release. A PR with only docs, tests or CI changes needs none of these. The website has the same steps in its own repo, with its own version number.

## Release checklist

Copy this for every release and tick it off in order.

**Before the PR, on `develop`**

- [ ] Everything for this release is merged into `develop` and CI is green
- [ ] The docs in [`docs/how-it-works/`](../how-it-works/README.md) of every changed feature show how it works now
- [ ] Choose the version number (table below)
- [ ] Set it in `app.json` and `package.json`: `npm version X.Y.Z --no-git-tag-version` changes `package.json` and `package-lock.json`; change `app.json` by hand
- [ ] Add the new version at the top of [`CHANGELOG.md`](../../CHANGELOG.md), commit and push

**Website first**

- [ ] If the app needs a new or changed API: that website version is live

**The PR**

- [ ] Open the PR `develop` → `main`, wait for green CI, merge with **Create a merge commit**
- [ ] `develop` still exists after the merge

**Build and check**

- [ ] Build the APK from `main` ([how](../setup/build/build-apk.md#every-build))
- [ ] Install it and check: log in, add a task, add a date, scroll and swipe

**Tag and release, after the APK works**

- [ ] GitHub → **Releases → Create a new release**: new tag `vX.Y.Z`, target **`main`**, title `vX.Y.Z: <main change>`, one or two sentences and a link to `CHANGELOG.md`. Label it **Pre-release** while the version is `0.x`
- [ ] In the BrainHub hub repo, update the README, the roadmap, `docs/planning/README.md` and the `README.md` of the feature there
- [ ] Delete `planning/<feature>/next-version/` and update the table in [planning/README.md](../planning/README.md)

## Version numbers

| Change | Example |
|---|---|
| Bug or security fix | `v0.1.0` → `v0.1.1` |
| New feature | `v0.1.1` → `v0.2.0` |
| The app is no longer in development (the owner decides) | `v1.0.0` |

Never move or reuse a tag that is already published: make a new version instead.
