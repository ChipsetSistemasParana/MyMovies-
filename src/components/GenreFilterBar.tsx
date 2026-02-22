import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import GenreChip from './GenreChip';
import type { Genre } from '../types/movie';

interface GenreFilterBarProps {
  genres: Genre[];
  selectedGenreId: number | null;
  onSelect: (id: number | null) => void;
}

export default function GenreFilterBar({ genres, selectedGenreId, onSelect }: GenreFilterBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <GenreChip
        label="All"
        selected={selectedGenreId === null}
        onPress={() => onSelect(null)}
      />
      {genres.map((genre) => (
        <GenreChip
          key={genre.id}
          label={genre.name}
          selected={selectedGenreId === genre.id}
          onPress={() => onSelect(genre.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 8,
  },
});
