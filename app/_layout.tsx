import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { theme, navigationTheme } from '../src/theme';
import { getDb } from '../src/db/database';
import { useMovieStore } from '../src/stores/useMovieStore';

SystemUI.setBackgroundColorAsync(theme.colors.background);

export default function RootLayout() {
  const refreshAll = useMovieStore((s) => s.refreshAll);

  useEffect(() => {
    getDb().then(() => refreshAll());
  }, []);

  return (
    <PaperProvider theme={theme}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.primary,
            headerTitleStyle: { color: theme.colors.onSurface },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="movie/[id]" options={{ title: 'Movie Details' }} />
          <Stack.Screen name="movie/edit/[id]" options={{ title: 'Edit Movie' }} />
          <Stack.Screen name="add/index" options={{ title: 'Add Movie' }} />
          <Stack.Screen name="add/manual" options={{ title: 'Add Movie' }} />
          <Stack.Screen name="search/tmdb" options={{ title: 'Search TMDB' }} />
        </Stack>
      </ThemeProvider>
    </PaperProvider>
  );
}
