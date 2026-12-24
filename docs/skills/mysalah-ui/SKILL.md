---
name: mysalah-ui
description: Design or review MySalah mobile layouts, navigation, typography, motion and accessibility.
---

Start with the user's immediate question on the affected screen. On Home, check how quickly someone can identify the next prayer and time remaining. On Qibla, distinguish the target bearing from the phone's heading even without color.

1. Inspect App.tsx and src/theme.ts. Reuse typography, spacing and colors where possible. For new visual directions, describe one concrete change and how it improves the primary task.
2. Use existing React Native Web primitives. Keep navigation compact while preserving generous touch areas, visible selected states, accessible labels and keyboard focus. Account for the home indicator and avoid covering scrollable content.
3. Check narrow and wide phones (320 and 430 CSS px), enlarged text, long city names and all supported themes. Keep changing countdown digits from shifting adjacent elements. Respect reduced motion.
4. For implementation, run npm run typecheck and inspect the changed screen when possible. For reviews, rank findings by impact and give a specific fix. Clearly separate observed issues from untested risks.
