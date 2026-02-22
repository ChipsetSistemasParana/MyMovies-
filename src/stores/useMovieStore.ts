import { create } from 'zustand';
import type { Genre, MovieInput, MovieWithGenres } from '../types/movie';
import * as movieDb from '../db/movies';

interface MovieState {
  wishlistMovies: MovieWithGenres[];
  watchedMovies: MovieWithGenres[];
  allGenres: Genre[];
  isLoading: boolean;
  error: string | null;
  loadWishlist: () => Promise<void>;
  loadWatched: () => Promise<void>;
  loadGenres: () => Promise<void>;
  refreshAll: () => Promise<void>;
  addMovie: (input: MovieInput) => Promise<void>;
  updateMovie: (id: number, input: Partial<MovieInput>) => Promise<void>;
  deleteMovie: (id: number) => Promise<void>;
  moveToWatched: (id: number, watchDate: string, userRating?: number) => Promise<void>;
  moveToWishlist: (id: number) => Promise<void>;
  getMovieById: (id: number) => Promise<MovieWithGenres | null>;
}

export const useMovieStore = create<MovieState>((set, get) => ({
  wishlistMovies: [],
  watchedMovies: [],
  allGenres: [],
  isLoading: false,
  error: null,

  loadWishlist: async () => {
    set({ isLoading: true, error: null });
    try {
      const wishlistMovies = await movieDb.listByStatus('wishlist');
      set({ wishlistMovies });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to load wishlist' });
    } finally {
      set({ isLoading: false });
    }
  },

  loadWatched: async () => {
    set({ isLoading: true, error: null });
    try {
      const watchedMovies = await movieDb.listByStatus('watched');
      set({ watchedMovies });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to load watched movies' });
    } finally {
      set({ isLoading: false });
    }
  },

  loadGenres: async () => {
    set({ isLoading: true, error: null });
    try {
      const allGenres = await movieDb.getAllGenres();
      set({ allGenres });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to load genres' });
    } finally {
      set({ isLoading: false });
    }
  },

  refreshAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const [wishlistMovies, watchedMovies, allGenres] = await Promise.all([
        movieDb.listByStatus('wishlist'),
        movieDb.listByStatus('watched'),
        movieDb.getAllGenres(),
      ]);
      set({ wishlistMovies, watchedMovies, allGenres });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to refresh data' });
    } finally {
      set({ isLoading: false });
    }
  },

  addMovie: async (input: MovieInput) => {
    set({ isLoading: true, error: null });
    try {
      await movieDb.insertMovie(input);
      await get().refreshAll();
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to add movie', isLoading: false });
    }
  },

  updateMovie: async (id: number, input: Partial<MovieInput>) => {
    set({ isLoading: true, error: null });
    try {
      await movieDb.updateMovie(id, input);
      await get().refreshAll();
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to update movie', isLoading: false });
    }
  },

  deleteMovie: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await movieDb.deleteMovie(id);
      await get().refreshAll();
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to delete movie', isLoading: false });
    }
  },

  moveToWatched: async (id: number, watchDate: string, userRating?: number) => {
    await get().updateMovie(id, {
      status: 'watched',
      watch_date: watchDate,
      user_rating: userRating ?? null,
    });
  },

  moveToWishlist: async (id: number) => {
    await get().updateMovie(id, {
      status: 'wishlist',
      watch_date: null,
      user_rating: null,
    });
  },

  getMovieById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const movie = await movieDb.getMovieById(id);
      return movie;
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to get movie' });
      return null;
    } finally {
      set({ isLoading: false });
    }
  },
}));
