# APEX Training OS

An installable, responsive fitness prototype for iPhone, Android and desktop browsers. It includes an animated 3D dumbbell rendered at the device's pixel density, workout set logging, nutrition logs, coaching bookings, membership controls and gym check-ins.

## Run locally

Open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Open http://localhost:8000 in a browser. You can also open index.html directly for a quick preview, although offline installation requires a web server.

## Install on a phone

Host the folder on an HTTPS static web host. Open its URL in Safari on iPhone and choose Share → Add to Home Screen. On Android, open it in Chrome and choose Install app or Add to Home screen. The service worker caches the app after the first visit.

## Prototype scope

Data is stored in the current browser on the current device. The initial profile and two meals are sample data. Coach bookings and membership changes are local demonstrations. There is no shared server, real payment processing, coach scheduling integration or account synchronization. An active session remains in memory until saved and is lost on reload. The animated scene is vector-rendered at up to 3× device pixel density and scales with the screen.

For production, connect an account and data service, real gym and coaching management, payment processing, and deployment infrastructure.
