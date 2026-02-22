import { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { FAB } from 'react-native-paper';
import { router } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useMovieStore } from '../../src/stores/useMovieStore';
import { useFilterStore } from '../../src/stores/useFilterStore';
import MovieList from '../../src/components/MovieList';
import ListToolbar from '../../src/components/ListToolbar';
import EmptyState from '../../src/components/EmptyState';

export default function WatchedScreen() {
  const watchedMovies = useMovieStore((s) => s.watchedMovies);
  const allGenres = useMovieStore((s) => s.allGenres);
  const isLoading = useMovieStore((s) => s.isLoading);
  const loadWatched = useMovieStore((s) => s.loadWatched);
  const loadGenres = useMovieStore((s) => s.loadGenres);

  const filters = useFilterStore((s) => s.watched);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadWatched();
      loadGenres();
    }, [])
  );

  const filteredMovies = useMemo(() => {
    let movies = watchedMovies;

    if (filters.search) {
      const query = filters.search.toLowerCase();
      movies = movies.filter((m) =>
        m.title.toLowerCase().includes(query)
      );
    }

    if (filters.genreFilter != null) {
      movies = movies.filter((m) =>
        m.genres.some((g) => g.id === filters.genreFilter)
      );
    }

    switch (filters.sortBy) {
      case 'title_asc':
        movies = [...movies].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'user_rating':
        movies = [...movies].sort(
          (a, b) => (b.user_rating ?? 0) - (a.user_rating ?? 0)
        );
        break;
      case 'imdb_rating':
        movies = [...movies].sort(
          (a, b) => (b.imdb_rating ?? 0) - (a.imdb_rating ?? 0)
        );
        break;
      case 'date_added':
      default:
        break;
    }

    return movies;
  }, [watchedMovies, filters]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadWatched();
    setRefreshing(false);
  }, []);

  if (watchedMovies.length === 0 && !isLoading) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="eye-check-outline"
          title="No watched movies yet"
          subtitle="Mark movies as watched to see them here"
        />
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => router.push('/add')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MovieList
        movies={filteredMovies}
        onMoviePress={(id) => router.push(`/movie/${id}`)}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        ListHeaderComponent={
          <ListToolbar tab="watched" genres={allGenres} />
        }
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => router.push('/add')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
