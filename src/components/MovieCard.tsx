import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Surface, Text } from 'react-native-paper';
import PosterImage from './PosterImage';
import StarRatingDisplay from './StarRatingDisplay';
import GenreChip from './GenreChip';
import { formatDuration } from '../utils/duration';
import { useAppTheme } from '../theme';
import type { MovieWithGenres } from '../types/movie';

interface MovieCardProps {
  movie: MovieWithGenres;
  onPress: () => void;
}

export default function MovieCard({ movie, onPress }: MovieCardProps) {
  const theme = useAppTheme();

  return (
    <Pressable onPress={onPress}>
      <Surface style={styles.card} elevation={1}>
        <PosterImage uri={movie.poster_url} width={80} height={120} />
        <View style={styles.info}>
          <Text variant="titleMedium" numberOfLines={1} style={{ fontWeight: 'bold' }}>
            {movie.title}
          </Text>
          {movie.genres.length > 0 && (
            <View style={styles.genreRow}>
              {movie.genres.slice(0, 3).map((g) => (
                <GenreChip key={g.id} label={g.name} />
              ))}
            </View>
          )}
          <StarRatingDisplay rating={movie.user_rating} size={16} />
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            {formatDuration(movie.duration)}
          </Text>
        </View>
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 4,
    justifyContent: 'center',
  },
  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
});
