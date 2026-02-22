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
import type { MovieWithGenres } from '../../src/types/movie';

export default function WishlistScreen() {
  const wishlistMovies = useMovieStore((s) => s.wishlistMovies);
  const allGenres = useMovieStore((s) => s.allGenres);
  const isLoading = useMovieStore((s) => s.isLoading);
  const loadWishlist = useMovieStore((s) => s.loadWishlist);
  const loadGenres = useMovieStore((s) => s.loadGenres);

  const filters = useFilterStore((s) => s.wishlist);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadWishlist();
      loadGenres();
    }, [])
  );

  const filteredMovies = useMemo(() => {
    let movies = wishlistMovies;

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
  }, [wishlistMovies, filters]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadWishlist();
    setRefreshing(false);
  }, []);

  if (wishlistMovies.length === 0 && !isLoading) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="movie-open-outline"
          title="Your wishlist is empty"
          subtitle="Add movies you want to watch"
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
          <ListToolbar tab="wishlist" genres={allGenres} />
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
