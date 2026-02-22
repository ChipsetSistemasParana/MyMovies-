export interface Movie {
  id: number;
  title: string;
  duration: number | null;
  synopsis: string | null;
  poster_url: string | null;
  imdb_rating: number | null;
  user_rating: number | null;
  watch_date: string | null;
  notes: string | null;
  status: 'wishlist' | 'watched';
  tmdb_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieWithGenres extends Movie {
  genres: Genre[];
}

export type MovieInput = Omit<Movie, 'id' | 'created_at' | 'updated_at'> & {
  genres: number[];
};

export interface MovieStats {
  totalWatched: number;
  avgRating: number | null;
  totalWatchTime: number;
  genreDistribution: { genre: string; count: number }[];
  monthlyWatched: { month: string; count: number }[];
}
