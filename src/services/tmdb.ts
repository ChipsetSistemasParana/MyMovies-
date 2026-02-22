import { TMDB_BASE_URL, TMDB_IMAGE_BASE } from '../constants/config';
import type { TMDBMovie, TMDBMovieDetail, TMDBSearchResponse } from '../types/tmdb';
import type { MovieInput } from '../types/movie';

const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

function getHeaders(): HeadersInit {
  return {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  };
}

export async function searchMovies(query: string): Promise<TMDBMovie[]> {
  const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`;

  const response = await fetch(url, { headers: getHeaders() });
  if (!response.ok) {
    throw new Error(`TMDB search failed: ${response.status} ${response.statusText}`);
  }

  const data: TMDBSearchResponse = await response.json();
  return data.results;
}

export async function getMovieDetails(tmdbId: number): Promise<TMDBMovieDetail> {
  const url = `${TMDB_BASE_URL}/movie/${tmdbId}?language=en-US`;

  const response = await fetch(url, { headers: getHeaders() });
  if (!response.ok) {
    throw new Error(`TMDB movie detail fetch failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export function getImageUrl(path: string | null, size: 'w342' | 'w500' = 'w342'): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function mapToMovieInput(detail: TMDBMovieDetail): MovieInput {
  return {
    title: detail.title,
    duration: detail.runtime,
    synopsis: detail.overview,
    poster_url: getImageUrl(detail.poster_path, 'w500'),
    imdb_rating: detail.vote_average,
    user_rating: null,
    watch_date: null,
    notes: null,
    status: 'wishlist',
    tmdb_id: detail.id,
    genres: detail.genres.map((g) => g.id),
  };
}
