# Troubleshooting: QR code and tunnel

Problems we hit while opening the app on the phone, and how to fix them.

## 1. Phone shows `java.io.IOException: Failed to download remote update`

**What it means:** Expo Go read the QR code but could not download the app code from the computer. The code is fine; the connection is blocked.

**Usual causes:**
- The computer's firewall or the router blocks the phone.
- The phone is on another Wi-Fi or on mobile data.
- Expo picked the wrong network address (see 3).

**Fix:** use tunnel mode:

```bash
npx expo start --tunnel
```

Then fully close Expo Go on the phone (swipe it away) and scan the **new** QR code.

## 2. `Couldn't create a signed tunnel URL ... You're not logged in to your Expo account`

**What it means:** tunnel mode needs an Expo account.

**Fix:**

```bash
npx expo login
npx expo whoami     # check
npx expo start --tunnel
```

Other option without an Expo account: `npx expo start --tunnel ngrok` (needs an ngrok account instead).

## 3. The address under the QR code is wrong

Under the QR code the terminal prints `Metro waiting on exp://<address>:8082`.

This computer has many networks (Docker `172.x.x.x`, Tailscale `100.x.x.x`). The phone can only reach the Wi-Fi/LAN address (for example `192.168.x.x`). Find it with:

```bash
ip -4 addr | grep 192.168
```

If Expo shows a `172.x` or `100.x` address, start it with the right one:

```bash
REACT_NATIVE_PACKAGER_HOSTNAME=192.168.x.x npx expo start
```

## 4. `Port 8081 is being used by another process`

Not an error. On this computer the Docker container `bytro_php` (another project) uses 8081. Answer **yes** and Expo uses **8082**, or start with `npm start` / `npm run tunnel`, which always use 8082. See *Ports* in [start-project.md](start-project.md#ports).

## 5. Web works (`http://localhost:8082`) but the phone does not

Normal when the network blocks the phone: the browser is on the same computer, the phone is not. Use tunnel mode (1).

## 6. Expo Go says the project is incompatible / SDK version

Update Expo Go from the store. This project uses **Expo SDK 58**.

## 7. Web shows `ERROR ... fetchThenEvalJs.js ... return eval(body)`

**What it means:** the browser tab was opened **before** files changed (code edited, or a package installed into `node_modules` while the server was running). The old tab loaded a new piece of code that does not fit its old code. Your code is usually fine.

**Fix:**

1. Hard refresh the browser: `Ctrl + Shift + R`.
2. Still there? Stop the server (`Ctrl + C`) and start it with a clean cache:

   ```bash
   npx expo start --tunnel --port 8082 --clear
   ```

## 8. Web shows a red badge *"A tree hydrated but some attributes ..."*

Only a warning, only on web. The web page is built first on the server (which does not know if you use dark mode) and then in the browser (which does), so colours from `useColorScheme()` can differ. It does not affect the phone app.

## Checklist when the QR scan fails

- [ ] Logged in: `npx expo whoami`
- [ ] Started with `npm run tunnel`
- [ ] QR address looks like `exp://xxxx.exp.direct`
- [ ] Expo Go updated and fully restarted before scanning
- [ ] Still failing? Copy the exact error from the phone and the `exp://...` line from the terminal
