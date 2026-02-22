import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { TextInput, Button, SegmentedButtons, Text } from 'react-native-paper';
import StarRating from './StarRating';
import GenreChip from './GenreChip';
import { useAppTheme } from '../theme';
import type { MovieInput, Genre } from '../types/movie';

interface MovieFormProps {
  initialValues?: Partial<MovieInput>;
  allGenres?: Genre[];
  onSubmit: (input: MovieInput) => void;
  isLoading?: boolean;
}

const defaultValues: MovieInput = {
  title: '',
  synopsis: null,
  duration: null,
  poster_url: null,
  imdb_rating: null,
  user_rating: null,
  watch_date: null,
  notes: null,
  status: 'wishlist',
  tmdb_id: null,
  genres: [],
};

export default function MovieForm({
  initialValues,
  allGenres = [],
  onSubmit,
  isLoading,
}: MovieFormProps) {
  const theme = useAppTheme();
  const [values, setValues] = useState<MovieInput>({
    ...defaultValues,
    ...initialValues,
  });
  const [titleError, setTitleError] = useState(false);

  const update = <K extends keyof MovieInput>(key: K, val: MovieInput[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (key === 'title') setTitleError(false);
  };

  const toggleGenre = (genreId: number) => {
    setValues((prev) => ({
      ...prev,
      genres: prev.genres.includes(genreId)
        ? prev.genres.filter((id) => id !== genreId)
        : [...prev.genres, genreId],
    }));
  };

  const handleSubmit = () => {
    if (!values.title.trim()) {
      setTitleError(true);
      return;
    }
    onSubmit(values);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        label="Title"
        value={values.title}
        onChangeText={(text) => update('title', text)}
        mode="outlined"
        error={titleError}
      />
      {titleError && (
        <Text style={{ color: theme.colors.error, fontSize: 12 }}>
          Title is required
        </Text>
      )}

      <TextInput
        label="Synopsis"
        value={values.synopsis ?? ''}
        onChangeText={(text) => update('synopsis', text || null)}
        mode="outlined"
        multiline
        numberOfLines={4}
      />

      <TextInput
        label="Duration (minutes)"
        value={values.duration != null ? String(values.duration) : ''}
        onChangeText={(text) =>
          update('duration', text ? parseInt(text, 10) || null : null)
        }
        mode="outlined"
        keyboardType="numeric"
      />

      <View style={styles.section}>
        <Text variant="labelLarge">Status</Text>
        <SegmentedButtons
          value={values.status}
          onValueChange={(val) =>
            update('status', val as 'wishlist' | 'watched')
          }
          buttons={[
            { value: 'wishlist', label: 'Wishlist' },
            { value: 'watched', label: 'Watched' },
          ]}
        />
      </View>

      {values.status === 'watched' && (
        <>
          <TextInput
            label="Watch Date (YYYY-MM-DD)"
            value={values.watch_date ?? ''}
            onChangeText={(text) => update('watch_date', text || null)}
            mode="outlined"
          />

          <View style={styles.section}>
            <Text variant="labelLarge">Your Rating</Text>
            <StarRating
              rating={values.user_rating ?? 0}
              onChange={(n) => update('user_rating', n)}
            />
          </View>
        </>
      )}

      {values.imdb_rating != null && (
        <View style={styles.section}>
          <Text variant="labelLarge">TMDB Rating</Text>
          <Text variant="bodyLarge">{values.imdb_rating.toFixed(1)} / 10</Text>
        </View>
      )}

      <TextInput
        label="Notes"
        value={values.notes ?? ''}
        onChangeText={(text) => update('notes', text || null)}
        mode="outlined"
        multiline
        numberOfLines={3}
      />

      {allGenres.length > 0 && (
        <View style={styles.section}>
          <Text variant="labelLarge">Genres</Text>
          <View style={styles.genreGrid}>
            {allGenres.map((genre) => (
              <GenreChip
                key={genre.id}
                label={genre.name}
                selected={values.genres.includes(genre.id)}
                onPress={() => toggleGenre(genre.id)}
              />
            ))}
          </View>
        </View>
      )}

      <Button
        mode="contained"
        onPress={handleSubmit}
        loading={isLoading}
        disabled={isLoading}
        style={styles.submitButton}
      >
        Save Movie
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  section: {
    gap: 8,
  },
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  submitButton: {
    marginTop: 8,
  },
});
