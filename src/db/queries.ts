import { getDb } from './database';

export async function getStats(): Promise<{
  totalWatched: number;
  avgRating: number | null;
  totalWatchTime: number;
}> {
  const db = await getDb();

  const row = await db.getFirstAsync<{
    totalWatched: number;
    avgRating: number | null;
    totalWatchTime: number;
  }>(
    `SELECT
       COUNT(*) as totalWatched,
       AVG(user_rating) as avgRating,
       COALESCE(SUM(duration), 0) as totalWatchTime
     FROM movies
     WHERE status = 'watched'`
  );

  return {
    totalWatched: row?.totalWatched ?? 0,
    avgRating: row?.avgRating ?? null,
    totalWatchTime: row?.totalWatchTime ?? 0,
  };
}

export async function getGenreDistribution(): Promise<
  { genre: string; count: number }[]
> {
  const db = await getDb();

  return db.getAllAsync<{ genre: string; count: number }>(
    `SELECT g.name as genre, COUNT(*) as count
     FROM movie_genres mg
     INNER JOIN genres g ON g.id = mg.genre_id
     INNER JOIN movies m ON m.id = mg.movie_id
     WHERE m.status = 'watched'
     GROUP BY g.id
     ORDER BY count DESC`
  );
}

export async function getMonthlyWatched(
  year?: number
): Promise<{ month: string; count: number }[]> {
  const db = await getDb();

  if (year !== undefined) {
    return db.getAllAsync<{ month: string; count: number }>(
      `SELECT strftime('%Y-%m', watch_date) as month, COUNT(*) as count
       FROM movies
       WHERE status = 'watched'
         AND watch_date IS NOT NULL
         AND CAST(strftime('%Y', watch_date) AS INTEGER) = ?
       GROUP BY month
       ORDER BY month`,
      year
    );
  }

  return db.getAllAsync<{ month: string; count: number }>(
    `SELECT strftime('%Y-%m', watch_date) as month, COUNT(*) as count
     FROM movies
     WHERE status = 'watched'
       AND watch_date IS NOT NULL
     GROUP BY month
     ORDER BY month`
  );
}
