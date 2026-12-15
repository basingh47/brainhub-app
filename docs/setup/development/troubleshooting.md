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

Not an error. Another program uses port 8081. Answer **yes** and Expo uses **8082**.

## 5. Web works (`http://localhost:8082`) but the phone does not

Normal when the network blocks the phone: the browser is on the same computer, the phone is not. Use tunnel mode (1).

## 6. Expo Go says the project is incompatible / SDK version

Update Expo Go from the store. This project uses **Expo SDK 58**.

## Checklist when the QR scan fails

- [ ] Logged in: `npx expo whoami`
- [ ] Started with `npx expo start --tunnel`
- [ ] QR address looks like `exp://xxxx.exp.direct`
- [ ] Expo Go updated and fully restarted before scanning
- [ ] Still failing? Copy the exact error from the phone and the `exp://...` line from the terminal
