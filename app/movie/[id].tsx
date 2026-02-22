import { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Button, Dialog, Portal, TextInput } from 'react-native-paper';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { useMovieStore } from '../../src/stores/useMovieStore';
import { useAppTheme } from '../../src/theme';
import PosterImage from '../../src/components/PosterImage';
import StarRatingDisplay from '../../src/components/StarRatingDisplay';
import StarRating from '../../src/components/StarRating';
import GenreChip from '../../src/components/GenreChip';
import { formatDate, getCurrentDate } from '../../src/utils/date';
import { formatDuration } from '../../src/utils/duration';
import type { MovieWithGenres } from '../../src/types/movie';

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useAppTheme();
  const getMovieById = useMovieStore((s) => s.getMovieById);
  const moveToWatched = useMovieStore((s) => s.moveToWatched);
  const moveToWishlist = useMovieStore((s) => s.moveToWishlist);
  const deleteMovie = useMovieStore((s) => s.deleteMovie);

  const [movie, setMovie] = useState<MovieWithGenres | null>(null);
  const [watchDialogVisible, setWatchDialogVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [watchDate, setWatchDate] = useState(getCurrentDate());
  const [watchRating, setWatchRating] = useState(0);

  useEffect(() => {
    if (id) {
      getMovieById(Number(id)).then(setMovie);
    }
  }, [id]);

  const handleMarkWatched = useCallback(async () => {
    if (!movie) return;
    await moveToWatched(movie.id, watchDate, watchRating > 0 ? watchRating : undefined);
    setWatchDialogVisible(false);
    const updated = await getMovieById(movie.id);
    setMovie(updated);
  }, [movie, watchDate, watchRating]);

  const handleMoveToWishlist = useCallback(async () => {
    if (!movie) return;
    await moveToWishlist(movie.id);
    const updated = await getMovieById(movie.id);
    setMovie(updated);
  }, [movie]);

  const handleDelete = useCallback(async () => {
    if (!movie) return;
    await deleteMovie(movie.id);
    setDeleteDialogVisible(false);
    router.back();
  }, [movie]);

  if (!movie) return null;

  return (
    <>
      <Stack.Screen options={{ title: movie.title }} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.posterContainer}>
          <PosterImage uri={movie.poster_url} width={200} height={300} />
        </View>

        <Text variant="headlineMedium" style={[styles.title, { color: theme.colors.onSurface }]}>
          {movie.title}
        </Text>

        {movie.genres.length > 0 && (
          <View style={styles.genreRow}>
            {movie.genres.map((g) => (
              <GenreChip key={g.id} label={g.name} />
            ))}
          </View>
        )}

        {movie.synopsis ? (
          <View style={styles.section}>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Synopsis
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
              {movie.synopsis}
            </Text>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Details
          </Text>
          <DetailRow label="Duration" value={formatDuration(movie.duration)} theme={theme} />
          {movie.imdb_rating != null && (
            <DetailRow label="TMDB Rating" value={`${movie.imdb_rating.toFixed(1)} / 10`} theme={theme} />
          )}
          <View style={styles.detailRow}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              User Rating
            </Text>
            <StarRatingDisplay rating={movie.user_rating} size={18} />
          </View>
          {movie.watch_date && (
            <DetailRow label="Watch Date" value={formatDate(movie.watch_date)} theme={theme} />
          )}
        </View>

        {movie.notes ? (
          <View style={styles.section}>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Notes
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
              {movie.notes}
            </Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          {movie.status === 'wishlist' ? (
            <Button
              mode="contained"
              icon="eye-check"
              onPress={() => setWatchDialogVisible(true)}
            >
              Mark as Watched
            </Button>
          ) : (
            <Button
              mode="contained"
              icon="movie-open-outline"
              onPress={handleMoveToWishlist}
            >
              Move to Wishlist
            </Button>
          )}
          <Button
            mode="outlined"
            icon="pencil"
            onPress={() => router.push(`/movie/edit/${movie.id}`)}
          >
            Edit
          </Button>
          <Button
            mode="outlined"
            icon="delete"
            textColor={theme.colors.error}
            onPress={() => setDeleteDialogVisible(true)}
          >
            Delete
          </Button>
        </View>
      </ScrollView>

      <Portal>
        <Dialog visible={watchDialogVisible} onDismiss={() => setWatchDialogVisible(false)}>
          <Dialog.Title>Mark as Watched</Dialog.Title>
          <Dialog.Content style={styles.dialogContent}>
            <TextInput
              label="Watch Date (YYYY-MM-DD)"
              value={watchDate}
              onChangeText={setWatchDate}
              mode="outlined"
            />
            <View style={styles.ratingSection}>
              <Text variant="labelLarge">Rating (optional)</Text>
              <StarRating
                rating={watchRating}
                onChange={setWatchRating}
              />
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setWatchDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleMarkWatched}>Confirm</Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog visible={deleteDialogVisible} onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Delete Movie</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to delete "{movie.title}"? This action cannot be undone.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)}>Cancel</Button>
            <Button textColor={theme.colors.error} onPress={handleDelete}>Delete</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </>
  );
}

function DetailRow({ label, value, theme }: { label: string; value: string; theme: ReturnType<typeof useAppTheme> }) {
  return (
    <View style={detailStyles.row}>
      <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
        {value}
      </Text>
    </View>
  );
}

const detailStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 16,
  },
  posterContainer: {
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  section: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    gap: 12,
    marginTop: 8,
  },
  dialogContent: {
    gap: 16,
  },
  ratingSection: {
    gap: 8,
  },
});
