import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import { router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '../../src/theme';

export default function AddMovieScreen() {
  const theme = useAppTheme();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.push('/search/tmdb')}>
        <Surface style={styles.card} elevation={2}>
          <MaterialCommunityIcons
            name="movie-search"
            size={48}
            color={theme.colors.primary}
          />
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
            Search TMDB
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Find and import movie details automatically
          </Text>
        </Surface>
      </Pressable>

      <Pressable onPress={() => router.push('/add/manual')}>
        <Surface style={styles.card} elevation={2}>
          <MaterialCommunityIcons
            name="pencil-plus"
            size={48}
            color={theme.colors.primary}
          />
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
            Add Manually
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Enter movie details yourself
          </Text>
        </Surface>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 24,
  },
  card: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    gap: 12,
  },
});
