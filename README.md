# MySalah

A mobile-first web app for prayer times, a 365-day calendar in each direction, and Qibla guidance. Built with Expo, React Native Web and TypeScript.

## Start locally

Install Node.js with npm, then run these commands from the project root.

```sh
npm ci          # First setup or after package-lock.json changes
npm run web     # Start the web app
```

Open the local URL printed by Expo. Changes reload as you save. Press Ctrl+C to stop the server. If changes look stale, restart with `npm run web -- --clear`.

## Test before deploying

```sh
npm run typecheck        # Check TypeScript
npx expo export -p web   # Build the production site in dist/
npx serve -s dist        # Preview that build locally
```

There is no automated `npm test` suite yet. Check these flows manually.

- Swipe between days, pick a date in the calendar and return to today. Check that the live countdown keeps running and prayer rows stay aligned.
- Change the Asr method and refresh to check that settings persist.
- On a phone, open the HTTPS preview below to test location permissions, Qibla and launching from the home screen.

## Deploy to Vercel

Run these from the project root. On first setup, select the existing MySalah project when prompted.

```sh
npx vercel login
npx vercel link
npx vercel deploy          # Create a preview URL for testing
```

After checking the preview, publish the current local source with `npx vercel deploy --prod`. Vercel uses `vercel.json` to build and serve `dist/`.

## Other useful commands

| Command | Purpose |
| --- | --- |
| `npm run` | List available scripts |
| `npm start` | Open Expo's development menu. Press W for web |
| `npm run ios` / `npm run android` | Launch native targets with the corresponding development tools |
| `npx expo install <package>` | Add a dependency using Expo's version selection |
| `npm uninstall <package>` | Remove a dependency |
