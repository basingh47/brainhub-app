# Start the project

The BrainHub app is an **Expo** (React Native + TypeScript) app. While developing, you run a small server on your computer (Metro) and open the app on your phone with **Expo Go**.

## What you need once

| Thing | Why | How |
|---|---|---|
| Node.js (v20 or newer) | Runs Expo and installs packages | `node -v` to check |
| Expo account (free) | Needed for tunnel mode now, and for store builds later | Sign up at https://expo.dev/signup |
| Expo Go on your phone | Opens the app while you develop | Play Store / App Store. Keep it **updated**: this project uses **Expo SDK 58** |

## First time on a computer

```bash
cd brainhub-app
npm install          # downloads packages into node_modules
npx expo login       # log in with your Expo account
npx expo whoami      # check: shows your username
```

## Every day: start the app

```bash
cd brainhub-app
npx expo start --tunnel
```

- If it says **`Port 8081 is being used by another process`**, answer **yes** to use **8082**. Another program on this computer uses 8081; that is fine.
- A **QR code** appears. Scan it:
  - **Android:** open Expo Go and tap *Scan QR code*.
  - **iPhone:** use the Camera app.
- The first load can take 30–60 seconds.

### Why `--tunnel`?

On this computer the phone cannot download the app straight from the computer's Wi-Fi address (firewall/network, see [troubleshooting.md](troubleshooting.md)). With `--tunnel`, both the computer and the phone connect **out** to an Expo server on the internet, so nothing is blocked. The QR code then shows an address like `exp://xxxx.exp.direct`.

Without a tunnel (only works when the phone can reach the computer directly):

```bash
npx expo start
```

## Keys in the terminal

| Key | Does |
|---|---|
| `r` | Reload the app |
| `w` | Open the web version in the browser (`http://localhost:8082`) |
| `j` | Open the debugger |
| `Ctrl + C` | Stop the server |

## Editing

- Screens live in `src/app/` (every file there is a screen).
- Save a file and the phone updates by itself.

## Note: `localhost` is only your computer

`http://localhost:8082` works in your computer's browser (web version). On the phone, `localhost` means the phone itself, so the phone always uses the address inside the QR code.
