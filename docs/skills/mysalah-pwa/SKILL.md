---
name: mysalah-pwa
description: Assess and test MySalah web app installation, browser permissions, notifications, compass and prayer timing.
---

Identify the target device, browser and launch mode from context. Treat browser tabs, installed web apps and native builds separately. Check package.json and the relevant web implementation. Verify changing platform constraints against current official docs before promising support.

Choose the relevant checks for the task.

- Installation and updates — inspect public/manifest.webmanifest, icons, index.ts and vercel.json. Test a fresh launch, reopening after deployment and loss of connectivity. Check actual caching before claiming offline support.
- Qibla — trace src/hooks/useQibla.web.ts. Check denied permissions, missing sensor readings, rotation across 359° and 0°, and resuming after backgrounding. Verify heading on a physical phone when available.
- Prayer times — trace src/hooks/usePrayerTimes.ts and src/services/prayerTimes.ts. Check the minute before and after a prayer, Isha to tomorrow's Fajr, local midnight, daylight saving changes and waking after a long pause.
- Notifications — inspect src/services/notifications.ts and any web worker or delivery backend. Distinguish foreground reminders, background delivery and sound. Check unsupported, denied and granted states. Use a test device for delivery tests.

For changes, run npm run typecheck. Report what was tested, the device or environment, and the shortest remaining manual check. Never treat desktop emulation as proof of sensor or background delivery behavior.
