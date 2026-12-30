# Build an APK (Android)

How to build an **APK**, a file you install directly on an Android phone. Unlike Expo Go, it runs without the laptop and without a QR code.

## How it works

The build does not run on your computer. **EAS Build** (Expo Application Services) builds the app on Expo's servers:

```
Your computer                 Expo's servers (EAS)                  Your phone
─────────────                 ────────────────────                  ──────────
eas build ──upload code──▶  Gradle builds the Android app
                             signs it with your keystore
                             saves the APK in your Expo account ──download──▶ install
```

- **Why in the cloud?** Building Android apps needs Android Studio, the Android SDK, Gradle and Java (many GB). EAS has all of it ready.
- **Why in your Expo account?** The builds and the **keystore** (the app's signing key) are kept safe in one place.

| Profile (`eas.json`) | Builds | Use for |
|---|---|---|
| `development` | Dev client (your own Expo Go) | Later, when the app uses native packages Expo Go does not have |
| **`preview`** | **APK** (`"buildType": "apk"`) | Testing on your phone, sharing with friends |
| `production` | AAB, version code increases automatically | Uploading to Google Play |

## One time only (done 2026-12-15)

| Step | Command | What it does |
|---|---|---|
| 1. Install the EAS tool | `npm install -g eas-cli` | Adds the `eas` command |
| 2. Log in | `eas login` | Same Expo account as `npx expo login` |
| 3. Set up EAS | `eas build:configure` (platforms: All) | Creates the EAS project `@basingh47/brainhub-app` on expo.dev, adds `extra.eas.projectId` to `app.json`, creates `eas.json` |
| 4. Make `preview` an APK | Add `"android": { "buildType": "apk" }` to `preview` in `eas.json` | By default Android builds are AAB (Play Store only, cannot be installed directly) |
| 5. Commit through `develop` | see below | `eas.json` and `app.json` reach `main` with a PR |

Also needed before the first build (already in `app.json`): app `name`, icon, splash, and `android.package` / `ios.bundleIdentifier` = `com.basingh47.brainhub`. **The package id can never change** once the app is on Google Play.

### Git flow for build config

`eas build:configure` changes files on whatever branch you are on. Never commit them to `main` directly:

```bash
git switch develop                  # uncommitted changes come with you
git add eas.json app.json
git commit -m "chore: add eas build config with apk preview profile"
git merge main                      # bring in GitHub's PR merge commit
git push
```

Then open a PR `develop` → `main` and merge it with **Create a merge commit**.

## Every build

Build from `main`, so the APK matches what was merged:

```bash
git switch main
git pull
git status                          # must be clean
eas build -p android --profile preview
```

> EAS uploads the files in your folder, **including uncommitted changes** (`.gitignore` files are skipped). Always build from a clean `main`.

**Before you build:** set `EXPO_PUBLIC_API_URL` to the live `https://` address (ending in `/api`) in the EAS environment variables. EAS does not get your `.env` file, and without the address nobody can log in. See [The API address](../development/start-project.md#the-api-address-env).

### Or build from GitHub

Instead of the command, you can start the build on expo.dev: **Builds → Build from GitHub**. It uses the code on GitHub, so nothing uncommitted can get in.

| Field | Value |
|---|---|
| Base directory | `/` |
| Platform | **Android** (iOS needs an Apple account) |
| Git ref | `main` |
| Build profile | `preview` |
| Environment (if it shows) | `preview` |

Expo asks for an `image` (the build computer) in `eas.json` for this. `preview` uses `latest`.

### What happens

1. **First build only: "Generate a new Android Keystore?"** Answer **yes**. EAS creates the signing key and stores it in your Expo account. Every later build uses the **same** key. Android only installs an update when it is signed with the same key.
2. **Upload:** the project is sent to EAS.
3. **"Build queued…"** with a link to `https://expo.dev/accounts/basingh47/projects/brainhub-app/builds/<id>`. Open it to watch the steps live.
4. **Wait** about 10–20 minutes on the free plan (sometimes longer when the queue is busy). You can close the terminal; the build keeps running online.
5. **Done:** the terminal and the build page show a **download link and QR code**.

### Why it takes long when the app is small

Your code is tiny, but the APK also contains the **React Native engine, the Expo modules and hundreds of Android libraries**, which Gradle compiles from scratch on a fresh server. On the free plan you also wait in a shared queue.

### Check a build from the terminal

```bash
eas build:list --platform android --limit 3
```

`Status` shows `in queue`, `in progress`, `finished` or `errored`. `Application Archive URL` is the APK download link.

## Install on the phone

1. Scan the QR code with the phone's **camera** (not Expo Go), or open the link on the phone.
2. Download the `.apk` file and open it.
3. Android asks to allow **"Install unknown apps"** for the browser or file manager: allow it.
4. The **BrainHub** icon appears on the home screen.

**Check:** BrainHub name and icon on the home screen, BrainHub logo on the splash, then the login screen. Log in with your account on the **live** site.

## Expo Go vs. APK

| | Expo Go (`npm run tunnel`) | APK (`eas build`) |
|---|---|---|
| Needs the laptop running | Yes | No |
| Code changes | Instant on save | Need a new build |
| Name and icon | Expo Go's | BrainHub's |
| Use for | Daily coding | Testing a finished version, sharing |

## Free plan

Expo's free plan has a limited number of builds per month and a shared queue. Build an APK when a version is worth keeping, not after every change.

## Problems

| Problem | Fix |
|---|---|
| `eas: command not found` | `npm install -g eas-cli` |
| Not logged in | `eas login`, check with `eas whoami` |
| Build `errored` | Open the build link, look at the red step's log, and fix that error. Run `npx expo-doctor` locally first |
| Phone says "App not installed" when updating | The installed app was signed with a different key (for example, a build from another Expo account). Uninstall the old app first |
| Login says "The API address is missing (EXPO_PUBLIC_API_URL)." | The variable was not set for this build. Set it in EAS and build again |
| Lost the keystore? | Not possible to lose while EAS manages it. See or back it up with `eas credentials -p android` |
