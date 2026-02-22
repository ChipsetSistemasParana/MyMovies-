import React from 'react';
import { View, StyleSheet } from 'react-native';
import SearchBar from './SearchBar';
import SortMenu from './SortMenu';
import GenreFilterBar from './GenreFilterBar';
import { useFilterStore } from '../stores/useFilterStore';
import type { Genre } from '../types/movie';

interface ListToolbarProps {
  tab: 'wishlist' | 'watched';
  genres: Genre[];
}

export default function ListToolbar({ tab, genres }: ListToolbarProps) {
  const filters = useFilterStore((s) => s[tab]);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setSortBy = useFilterStore((s) => s.setSortBy);
  const setGenreFilter = useFilterStore((s) => s.setGenreFilter);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <SearchBar
          value={filters.search}
          onChangeText={(text) => setSearch(tab, text)}
          placeholder="Search movies..."
        />
        <SortMenu
          value={filters.sortBy}
          onChange={(value) => setSortBy(tab, value as typeof filters.sortBy)}
        />
      </View>
      <GenreFilterBar
        genres={genres}
        selectedGenreId={filters.genreFilter}
        onSelect={(id) => setGenreFilter(tab, id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 4,
  },
});
