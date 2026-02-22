import { useState, useCallback, useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { Text, Searchbar } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { searchMovies, getMovieDetails, getImageUrl, mapToMovieInput } from '../../src/services/tmdb';
import { useAppTheme } from '../../src/theme';
import PosterImage from '../../src/components/PosterImage';
import type { TMDBMovie } from '../../src/types/tmdb';

export default function TMDBSearchScreen() {
  const theme = useAppTheme();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (!query.trim()) {
      setResults([]);
      setError(null);
      return;
    }

    timerRef.current = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await searchMovies(query.trim());
        setResults(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Search failed');
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query]);

  const handleSelect = useCallback(async (tmdbMovie: TMDBMovie) => {
    setLoadingDetail(true);
    try {
      const detail = await getMovieDetails(tmdbMovie.id);
      const input = mapToMovieInput(detail);
      const genreIds = detail.genres.map((g) => g.id);
      const genreNames = detail.genres.map((g) => g.name);

      router.push({
        pathname: '/add/manual',
        params: {
          title: input.title,
          synopsis: input.synopsis ?? '',
          duration: input.duration != null ? String(input.duration) : '',
          poster_url: input.poster_url ?? '',
          imdb_rating: input.imdb_rating != null ? String(input.imdb_rating) : '',
          tmdb_id: String(detail.id),
          genres: JSON.stringify(genreIds),
          genreNames: JSON.stringify(genreNames),
        },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load movie details');
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: TMDBMovie }) => {
      const year = item.release_date ? item.release_date.split('-')[0] : '';
      return (
        <Pressable onPress={() => handleSelect(item)}>
          <View style={styles.resultRow}>
            <PosterImage uri={getImageUrl(item.poster_path)} width={60} height={90} />
            <View style={styles.resultInfo}>
              <Text variant="titleMedium" numberOfLines={2} style={{ color: theme.colors.onSurface }}>
                {item.title}
              </Text>
              {year ? (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {year}
                </Text>
              ) : null}
              {item.vote_average > 0 && (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  TMDB: {item.vote_average.toFixed(1)}
                </Text>
              )}
            </View>
          </View>
        </Pressable>
      );
    },
    [handleSelect, theme]
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search movies on TMDB..."
        value={query}
        onChangeText={setQuery}
        style={styles.searchbar}
        autoFocus
      />

      {loadingDetail && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, marginTop: 8 }}>
            Loading movie details...
          </Text>
        </View>
      )}

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      )}

      {error && (
        <View style={styles.center}>
          <Text variant="bodyMedium" style={{ color: theme.colors.error }}>
            {error}
          </Text>
        </View>
      )}

      {!loading && !error && results.length === 0 && query.trim().length > 0 && (
        <View style={styles.center}>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            No results found
          </Text>
        </View>
      )}

      {!loading && results.length > 0 && (
        <FlashList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchbar: {
    margin: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 10,
  },
  resultRow: {
    flexDirection: 'row',
    padding: 12,
    paddingHorizontal: 16,
    gap: 12,
    alignItems: 'center',
  },
  resultInfo: {
    flex: 1,
    gap: 4,
  },
});
