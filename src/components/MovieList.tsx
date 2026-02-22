import React from 'react';
import { RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import MovieCard from './MovieCard';
import EmptyState from './EmptyState';
import { useAppTheme } from '../theme';
import type { MovieWithGenres } from '../types/movie';

interface MovieListProps {
  movies: MovieWithGenres[];
  onMoviePress: (id: number) => void;
  onRefresh: () => void;
  refreshing: boolean;
  ListHeaderComponent?: React.ReactElement;
}

export default function MovieList({
  movies,
  onMoviePress,
  onRefresh,
  refreshing,
  ListHeaderComponent,
}: MovieListProps) {
  const theme = useAppTheme();

  return (
    <FlashList
      data={movies}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <MovieCard movie={item} onPress={() => onMoviePress(item.id)} />
      )}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        <EmptyState
          icon="movie-search-outline"
          title="No movies found"
          subtitle="Try adjusting your filters or add a new movie"
        />
      }
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.colors.primary}
          colors={[theme.colors.primary]}
        />
      }
    />
  );
}
