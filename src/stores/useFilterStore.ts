import { create } from 'zustand';

type SortOption = 'date_added' | 'title_asc' | 'user_rating' | 'imdb_rating';
type TabName = 'wishlist' | 'watched';

interface TabFilters {
  search: string;
  sortBy: SortOption;
  genreFilter: number | null;
}

interface FilterState {
  wishlist: TabFilters;
  watched: TabFilters;
  setSearch: (tab: TabName, value: string) => void;
  setSortBy: (tab: TabName, value: SortOption) => void;
  setGenreFilter: (tab: TabName, genreId: number | null) => void;
  resetFilters: (tab: TabName) => void;
}

const defaultFilters: TabFilters = {
  search: '',
  sortBy: 'date_added',
  genreFilter: null,
};

export const useFilterStore = create<FilterState>((set) => ({
  wishlist: { ...defaultFilters },
  watched: { ...defaultFilters },

  setSearch: (tab, value) =>
    set((state) => ({
      [tab]: { ...state[tab], search: value },
    })),

  setSortBy: (tab, value) =>
    set((state) => ({
      [tab]: { ...state[tab], sortBy: value },
    })),

  setGenreFilter: (tab, genreId) =>
    set((state) => ({
      [tab]: { ...state[tab], genreFilter: genreId },
    })),

  resetFilters: (tab) =>
    set({ [tab]: { ...defaultFilters } }),
}));
