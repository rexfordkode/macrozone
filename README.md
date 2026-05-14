# Macrozone

Macrozone is a lightweight mobile app for tracking meals and macronutrients (protein, carbs, fat). It helps you add meals, view recent entries, and see a quick nutritional summary.

## Features

- Add meals with macronutrient values
- View recent meals and summaries
- Share meal entries
- Local storage of meals
- Optional reminders/notifications

## Tech stack

- Expo (React Native) + TypeScript
- File-based routing (app folder)
- EAS for build configuration

## Quick start

Prerequisites: Node.js and a working Expo CLI environment.

```bash
npm install
npx expo start
```

- To run on Android emulator: `npx expo run:android`
- To run on iOS simulator: `npx expo run:ios`
- To build with EAS: `eas build --platform <android|ios>` (requires EAS setup)

## Project structure (key paths)

- `src/app/` — routing and screens
- `src/components/` — reusable UI components
- `src/storage/` — local persistence (meals)
- `src/styles/` — theme and global styles
- `src/utils/` — helpers (notifications, summary)

Start editing the app in `src/app/` to modify routes and screens.

## Development notes

- This project uses TypeScript; build artifacts like `*.tsbuildinfo` are ignored by `.gitignore`.
- I updated `.gitignore` to exclude editor folders, build artifacts, and native build outputs.

## Contributing

If you'd like to contribute, open a branch, make small focused changes, and open a pull request. Keep commits atomic and include a short, descriptive message.

## License

This repository does not include a license file. Add one (for example MIT) if you plan to open-source the project.

---

See `src/app` and `src/components` to get started. The README was updated to reflect Macrozone's purpose.
