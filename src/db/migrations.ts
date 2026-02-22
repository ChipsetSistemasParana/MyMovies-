export interface Migration {
  version: number;
  up: string[];
}

export const migrations: Migration[] = [
  {
    version: 1,
    up: [
      `CREATE TABLE IF NOT EXISTS movies (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        title         TEXT    NOT NULL,
        duration      INTEGER,
        synopsis      TEXT,
        poster_url    TEXT,
        imdb_rating   REAL,
        user_rating   INTEGER,
        watch_date    TEXT,
        notes         TEXT,
        status        TEXT    NOT NULL DEFAULT 'wishlist',
        tmdb_id       INTEGER,
        created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
        updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS genres (
        id   INTEGER PRIMARY KEY,
        name TEXT    NOT NULL UNIQUE
      )`,
      `CREATE TABLE IF NOT EXISTS movie_genres (
        movie_id INTEGER NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
        genre_id INTEGER NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
        PRIMARY KEY (movie_id, genre_id)
      )`,
      `CREATE INDEX IF NOT EXISTS idx_movies_status ON movies(status)`,
      `CREATE INDEX IF NOT EXISTS idx_movies_title ON movies(title COLLATE NOCASE)`,
      `CREATE INDEX IF NOT EXISTS idx_movies_user_rating ON movies(user_rating)`,
      `CREATE INDEX IF NOT EXISTS idx_movies_imdb_rating ON movies(imdb_rating)`,
      `CREATE INDEX IF NOT EXISTS idx_movies_created_at ON movies(created_at)`,
      `CREATE INDEX IF NOT EXISTS idx_movies_watch_date ON movies(watch_date)`,
      `CREATE INDEX IF NOT EXISTS idx_movie_genres_genre ON movie_genres(genre_id)`,
    ],
  },
];
