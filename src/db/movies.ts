import type { SQLiteBindValue } from 'expo-sqlite';
import { getDb } from './database';
import type { Genre, Movie, MovieInput, MovieWithGenres } from '../types/movie';

export async function ensureGenres(
  genres: { id: number; name: string }[]
): Promise<void> {
  if (genres.length === 0) return;
  const db = await getDb();
  for (const genre of genres) {
    await db.runAsync(
      'INSERT OR IGNORE INTO genres (id, name) VALUES (?, ?)',
      genre.id,
      genre.name
    );
  }
}

export async function insertMovie(input: MovieInput): Promise<number> {
  const db = await getDb();

  const result = await db.runAsync(
    `INSERT INTO movies (title, duration, synopsis, poster_url, imdb_rating, user_rating, watch_date, notes, status, tmdb_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    input.title,
    input.duration ?? null,
    input.synopsis ?? null,
    input.poster_url ?? null,
    input.imdb_rating ?? null,
    input.user_rating ?? null,
    input.watch_date ?? null,
    input.notes ?? null,
    input.status,
    input.tmdb_id ?? null
  );

  const movieId = result.lastInsertRowId;

  for (const genreId of input.genres) {
    await db.runAsync(
      'INSERT INTO movie_genres (movie_id, genre_id) VALUES (?, ?)',
      movieId,
      genreId
    );
  }

  return movieId;
}

export async function updateMovie(
  id: number,
  input: Partial<MovieInput>
): Promise<void> {
  const db = await getDb();

  const fields: string[] = [];
  const values: SQLiteBindValue[] = [];

  const columnMap: Record<string, SQLiteBindValue | undefined> = {
    title: input.title,
    duration: input.duration,
    synopsis: input.synopsis,
    poster_url: input.poster_url,
    imdb_rating: input.imdb_rating,
    user_rating: input.user_rating,
    watch_date: input.watch_date,
    notes: input.notes,
    status: input.status,
    tmdb_id: input.tmdb_id,
  };

  for (const [col, val] of Object.entries(columnMap)) {
    if (val !== undefined) {
      fields.push(`${col} = ?`);
      values.push(val ?? null);
    }
  }

  if (fields.length > 0) {
    fields.push("updated_at = datetime('now')");
    values.push(id);
    await db.runAsync(
      `UPDATE movies SET ${fields.join(', ')} WHERE id = ?`,
      ...values
    );
  }

  if (input.genres !== undefined) {
    await db.runAsync('DELETE FROM movie_genres WHERE movie_id = ?', id);
    for (const genreId of input.genres) {
      await db.runAsync(
        'INSERT INTO movie_genres (movie_id, genre_id) VALUES (?, ?)',
        id,
        genreId
      );
    }
  }
}

export async function deleteMovie(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM movies WHERE id = ?', id);
}

export async function getMovieById(
  id: number
): Promise<MovieWithGenres | null> {
  const db = await getDb();

  const movie = await db.getFirstAsync<Movie>(
    'SELECT * FROM movies WHERE id = ?',
    id
  );
  if (!movie) return null;

  const genres = await db.getAllAsync<Genre>(
    `SELECT g.id, g.name FROM genres g
     INNER JOIN movie_genres mg ON mg.genre_id = g.id
     WHERE mg.movie_id = ?`,
    id
  );

  return { ...movie, genres };
}

export async function listByStatus(
  status: 'wishlist' | 'watched'
): Promise<MovieWithGenres[]> {
  const db = await getDb();

  const movies = await db.getAllAsync<Movie>(
    'SELECT * FROM movies WHERE status = ? ORDER BY created_at DESC',
    status
  );

  if (movies.length === 0) return [];

  const movieIds = movies.map((m) => m.id);
  const placeholders = movieIds.map(() => '?').join(',');

  const genreRows = await db.getAllAsync<{
    movie_id: number;
    genre_id: number;
    name: string;
  }>(
    `SELECT mg.movie_id, g.id as genre_id, g.name
     FROM movie_genres mg
     INNER JOIN genres g ON g.id = mg.genre_id
     WHERE mg.movie_id IN (${placeholders})`,
    ...movieIds
  );

  const genreMap = new Map<number, Genre[]>();
  for (const row of genreRows) {
    const list = genreMap.get(row.movie_id) ?? [];
    list.push({ id: row.genre_id, name: row.name });
    genreMap.set(row.movie_id, list);
  }

  return movies.map((movie) => ({
    ...movie,
    genres: genreMap.get(movie.id) ?? [],
  }));
}

export async function getAllGenres(): Promise<Genre[]> {
  const db = await getDb();
  return db.getAllAsync<Genre>(
    `SELECT DISTINCT g.id, g.name FROM genres g
     INNER JOIN movie_genres mg ON mg.genre_id = g.id
     ORDER BY g.name`
  );
}
