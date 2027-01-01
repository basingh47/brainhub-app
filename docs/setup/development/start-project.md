# Start the project

The BrainHub app is an **Expo** (React Native + TypeScript) app. While developing, you run a small server on your computer (Metro) and open the app on your phone with **Expo Go**.

## What you need once

| Thing | Why | How |
|---|---|---|
| Node.js 24, same as CI (Expo SDK 58 needs at least 22.13) | Runs Expo and installs packages | `node -v` to check |
| Expo account (free) | Needed for tunnel mode now, and for store builds later | Sign up at https://expo.dev/signup |
| Expo Go on your phone | Opens the app while you develop | Play Store / App Store. Keep it **updated**: this project uses **Expo SDK 58** |

## First time on a computer

Setting up the whole project, website included: [new computer](https://github.com/basingh47/brainhub/blob/main/docs/setup-new-computer.md). To log in you need an account on the website you connect to: run `./vendor/bin/sail artisan user:create` in `brainhub-web`.

```bash
cd brainhub-app
npm install          # downloads packages into node_modules
cp .env.example .env # then set your computer's Wi-Fi address in it
npx expo login       # log in with your Expo account
npx expo whoami      # check: shows your username
```

## Every day vs. one time

| When | What |
|---|---|
| **Every day** | `npm run tunnel`, then scan the QR code with Expo Go, then code and save |
| After `git pull` changed `package.json`, or a new package | `npm install` |
| Only if `npx expo whoami` says you are not logged in | `npx expo login` |
| One time only (done) | `create-expo-app`, install Expo Go, create the Expo account |

## Every day: start the app

```bash
cd brainhub-app
npm run tunnel
```

`npm run tunnel` runs `expo start --tunnel --port 8082` (see `scripts` in `package.json`), so you never get the port question.
- A **QR code** appears. Scan it:
  - **Android:** open Expo Go and tap *Scan QR code*.
  - **iPhone:** use the Camera app.
- The first load can take 30–60 seconds.

### Why `--tunnel`?

On this computer the phone cannot download the app straight from the computer's Wi-Fi address (firewall/network, see [troubleshooting.md](troubleshooting.md)). With `--tunnel`, both the computer and the phone connect **out** to an Expo server on the internet, so nothing is blocked. The QR code then shows an address like `exp://xxxx.exp.direct`.

Without a tunnel (only works when the phone can reach the computer directly):

```bash
npm start            # = expo start --port 8082
```

## Ports

| Port | Used by | Notes |
|---|---|---|
| **8082** | **BrainHub app** (Expo / Metro server) | Fixed in `package.json` scripts. Web version: http://localhost:8082 |
| 8081 | Not us: Docker container `bytro_php` (another project) | Expo's default port, so plain `npx expo start` asks *"Use port 8082 instead?"*. Answer **yes**, or use the npm scripts above |
| 8000 | BrainHub web (Laravel, Sail) | The API the app calls. Address: `EXPO_PUBLIC_API_URL` in `.env` |

Check what uses a port:

```bash
ss -ltnp | grep 8081
docker ps --format '{{.Names}} {{.Ports}}' | grep 8081
```

## Keys in the terminal

| Key | Does |
|---|---|
| `r` | Reload the app |
| `Shift + r` (or restart with `--clear`) | Rebuild without the cache |
| `w` | Open the web version in the browser (`http://localhost:8082`) |
| `j` | Open the debugger |
| `Ctrl + C` | Stop the server |

## Editing

- Screens live in `src/app/` (every file there is a screen).
- Save a file and the phone updates by itself.

## The API address (`.env`)

Login needs `brainhub-web` running and `EXPO_PUBLIC_API_URL=http://192.168.x.x:8000/api` in `.env`. After changing it, fully reload the app.

- **Tunnel mode only carries the app code**, not the API: the phone must be on the same Wi-Fi and reach port 8000. Test it by opening `http://192.168.x.x:8000/up` in the phone's browser.
- `.env` is not in git and EAS builds skip it: before building an APK, set `EXPO_PUBLIC_API_URL` to the live `https://` address in the EAS environment variables.

## Note: `localhost` is only your computer

`http://localhost:8082` works in your computer's browser (web version). On the phone, `localhost` means the phone itself, so the phone always uses the address inside the QR code.
