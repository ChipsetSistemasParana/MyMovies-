import { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useMovieStore } from '../../../src/stores/useMovieStore';
import { useAppTheme } from '../../../src/theme';
import MovieForm from '../../../src/components/MovieForm';
import type { MovieWithGenres, MovieInput } from '../../../src/types/movie';

export default function EditMovieScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useAppTheme();
  const getMovieById = useMovieStore((s) => s.getMovieById);
  const updateMovie = useMovieStore((s) => s.updateMovie);
  const allGenres = useMovieStore((s) => s.allGenres);
  const loadGenres = useMovieStore((s) => s.loadGenres);
  const isLoading = useMovieStore((s) => s.isLoading);

  const [movie, setMovie] = useState<MovieWithGenres | null>(null);

  useEffect(() => {
    loadGenres();
    if (id) {
      getMovieById(Number(id)).then(setMovie);
    }
  }, [id]);

  const handleSubmit = async (input: MovieInput) => {
    if (!movie) return;
    await updateMovie(movie.id, input);
    router.back();
  };

  if (!movie) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const initialValues: Partial<MovieInput> = {
    title: movie.title,
    synopsis: movie.synopsis,
    duration: movie.duration,
    poster_url: movie.poster_url,
    imdb_rating: movie.imdb_rating,
    user_rating: movie.user_rating,
    watch_date: movie.watch_date,
    notes: movie.notes,
    status: movie.status,
    tmdb_id: movie.tmdb_id,
    genres: movie.genres.map((g) => g.id),
  };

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
