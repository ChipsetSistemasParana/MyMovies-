import { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useMovieStore } from '../../src/stores/useMovieStore';
import { useAppTheme } from '../../src/theme';
import MovieForm from '../../src/components/MovieForm';
import { ensureGenres } from '../../src/db/movies';
import type { MovieInput } from '../../src/types/movie';

export default function ManualAddScreen() {
  const params = useLocalSearchParams<{
    title?: string;
    synopsis?: string;
    duration?: string;
    poster_url?: string;
    imdb_rating?: string;
    tmdb_id?: string;
    genres?: string;
    genreNames?: string;
  }>();

  const theme = useAppTheme();
  const addMovie = useMovieStore((s) => s.addMovie);
  const allGenres = useMovieStore((s) => s.allGenres);
  const loadGenres = useMovieStore((s) => s.loadGenres);
  const isLoading = useMovieStore((s) => s.isLoading);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      if (params.genres && params.genreNames) {
        try {
          const genreIds: number[] = JSON.parse(params.genres);
          const genreNamesList: string[] = JSON.parse(params.genreNames);
          const genresToEnsure = genreIds.map((id, i) => ({
            id,
            name: genreNamesList[i] ?? `Genre ${id}`,
          }));
          await ensureGenres(genresToEnsure);
        } catch {
          // ignore parse errors
        }
      }
      await loadGenres();
      setReady(true);
    }
    init();
  }, []);

  const handleSubmit = async (input: MovieInput) => {
    await addMovie(input);
    router.replace('/(tabs)');
  };

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const initialValues: Partial<MovieInput> = {};

  if (params.title) initialValues.title = params.title;
  if (params.synopsis) initialValues.synopsis = params.synopsis;
  if (params.duration) initialValues.duration = parseInt(params.duration, 10) || null;
  if (params.poster_url) initialValues.poster_url = params.poster_url;
  if (params.imdb_rating) initialValues.imdb_rating = parseFloat(params.imdb_rating) || null;
  if (params.tmdb_id) initialValues.tmdb_id = parseInt(params.tmdb_id, 10) || null;
  if (params.genres) {
    try {
      initialValues.genres = JSON.parse(params.genres);
    } catch {
      // ignore
    }
  }

  return (
    <MovieForm
      initialValues={initialValues}
      allGenres={allGenres}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
