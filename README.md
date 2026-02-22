# MyMovies

Personal movie tracker app for Android. Manage a wishlist and watched list with TMDB auto-fill, ratings, notes, and viewing statistics.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your TMDB API key to `.env`:
   ```
   EXPO_PUBLIC_TMDB_API_KEY=your_key_here
   ```

3. Start the dev server:
   ```bash
   npx expo start
   ```

## Tech Stack

- Expo SDK 54 + React Native 0.81
- expo-router (file-based routing)
- expo-sqlite (local database)
- React Native Paper v5 (MD3 dark theme)
- Zustand (state management)
- FlashList (performant lists)
