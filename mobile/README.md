# AgriTech Mobile

Expo Router + React Native + TypeScript application. The existing React web
application and FastAPI backend remain separate projects.

## Requirements

- Node.js `^22.13.0`, `^24.3.0`, `^26.0.0`, or `>=27.0.0` (Expo SDK 58 support).
- npm.
- Android Studio and an Android emulator, or an Android device with Expo Go.

## Configure the API

Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_BASE_URL` to the FastAPI
API root ending in `/api`.

- Android emulator: `http://10.0.2.2:8000/api`
- Physical Android device: `http://<computer-LAN-IP>:8000/api`

For a physical device, put the phone and computer on the same network, allow
inbound traffic to port 8000 in the computer firewall, and run FastAPI bound to
`0.0.0.0`. Restart Expo after changing `.env` with `npx expo start --clear`.
The API URL is public configuration; do not put database, Gemini, or other
private credentials in this app.

## Start

From this directory:

```powershell
npm install
npx expo start
```

Press `a` to open an available Android emulator, or scan the development QR
code with Expo Go on a physical Android device. `npm run android` also starts
Expo and attempts to open the emulator.

The current backend authentication contract uses MongoDB and JWT. Registration
creates the account and returns its user profile; users then sign in to receive
a bearer token. No backend contract or database migration is performed here.

## Disease detection

Open **Disease Detection** from the dashboard and choose **Upload from device**
or **Capture with camera**. Gallery selection requests media-library permission
only when selected; camera capture requests camera permission only when the
camera option is chosen. Both paths lead to the same review screen, where the
user explicitly taps **Analyze**. The app uploads the selected JPEG, PNG or
WebP file to `POST /api/disease/predict` and only shows a result after validating
a successful backend response. The result confidence is the model score, not a
guarantee of diagnostic accuracy.

For Android device testing, configure `EXPO_PUBLIC_API_BASE_URL` in `.env` to
the computer's LAN address ending in `/api`, start FastAPI on `0.0.0.0`, and
allow port 8000 through the firewall. Rebuild the native app after changing
camera permission configuration in `app.json`.
