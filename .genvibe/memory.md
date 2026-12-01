<!-- genvibe-memory covers:rhXLpse9SVGVDDwX -->
## What this app is
- ROOMMATE: a planned native Expo + React Native sitcom-style habit game about Greg, a lazy cockroach who resists healthy habits.

## Working (confirmed)
- Page `/` passed a crash check with no failed backend request (check: crash check on `/`).

## Claimed, not yet confirmed
- Agent says the app includes onboarding, the Room, habit tools, episodes, Journey, settings, and other preview concepts. The welcome screen reportedly renders; the full flow was not tapped through.
- Agent says onboarding has seven optional questions, scores six behavior profiles, and supports a dominant and secondary profile, renaming Greg, and changing profiles.
- Agent says the Room has six interactive objects, time- and mood-based Greg positions, a daily suggestion, and activity actions.
- Agent says local game logic covers dialogue, episodes, and profiles.
- Agent says the changed files include `lib/theme.ts`, `lib/types.ts`, `lib/art.ts`, `lib/content.ts`, `lib/dialogue.ts`, `lib/episodes.ts`, `lib/logic.ts`, `lib/store.tsx`, components under `components/`, and screens under `app/`, including onboarding, tabs, tools, episodes, activities, Plus, and previews.

## Open bugs
—

## Design
- Agent-described visual identity: warm cream, olive, and charcoal palette; amber lighting; cinematic apartment photography; sitcom tone.
- Fonts added: Archivo Black and Archivo via `@expo-google-fonts/archivo-black` and `@expo-google-fonts/archivo`.

## Structure
- Agent says the project uses Expo/React Native, with screens in `app/`, shared components in `components/`, and game logic/content in `lib/`.
- Agent says `yarn install && yarn dev` was run.

## User preferences & rules
- Build a real React Native + Expo mobile app—not a React website, PWA, or WebView wrapper.
- Use the existing Google AI Studio prototype and reference images as the foundation; preserve visual identity, functionality, and ROOMMATE gameplay mechanics.
- Keep source exportable to GitHub for continued development with GitHub Copilot.
- Avoid proprietary platform dependencies, mandatory cloud services, and paid APIs.
- Prioritize a working native app, clean maintainable code, and locally stored data.
