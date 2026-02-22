import {
  MD3DarkTheme,
  useTheme,
} from 'react-native-paper';
import { DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import type { MD3Theme } from 'react-native-paper';

export const theme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#BB86FC',
    secondary: '#03DAC6',
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2C2C2C',
    error: '#CF6679',
  },
};

export const navigationTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.onSurface,
    border: theme.colors.surfaceVariant,
    notification: theme.colors.error,
  },
};

export function useAppTheme() {
  return useTheme<typeof theme>();
}
