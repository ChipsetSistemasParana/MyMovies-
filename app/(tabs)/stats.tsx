import { useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import * as queries from '../../src/db/queries';
import { useAppTheme } from '../../src/theme';
import StatCard from '../../src/components/StatCard';
import GenreChart from '../../src/components/GenreChart';
import MonthlyChart from '../../src/components/MonthlyChart';
import EmptyState from '../../src/components/EmptyState';
import { formatRating, formatWatchTime } from '../../src/utils/stats';

export default function StatsScreen() {
  const theme = useAppTheme();
  const [stats, setStats] = useState<{
    totalWatched: number;
    avgRating: number | null;
    totalWatchTime: number;
  } | null>(null);
  const [genreData, setGenreData] = useState<{ genre: string; count: number }[]>([]);
  const [monthlyData, setMonthlyData] = useState<{ month: string; count: number }[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function loadStats() {
        const [s, g, m] = await Promise.all([
          queries.getStats(),
          queries.getGenreDistribution(),
          queries.getMonthlyWatched(),
        ]);
        setStats(s);
        setGenreData(g);
        setMonthlyData(m);
      }
      loadStats();
    }, [])
  );

  if (stats == null) return null;

  if (stats.totalWatched === 0) {
    return (
      <EmptyState
        icon="chart-bar"
        title="No statistics yet"
        subtitle="Watch some movies to see your stats"
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.statRow}>
        <StatCard
          value={stats.totalWatched}
          label="Total Watched"
          icon="eye-check"
        />
        <StatCard
          value={formatRating(stats.avgRating)}
          label="Avg Rating"
          icon="star"
        />
        <StatCard
          value={formatWatchTime(stats.totalWatchTime)}
          label="Watch Time"
          icon="clock-outline"
        />
      </View>

      {genreData.length > 0 && (
        <View style={styles.section}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
            Genre Distribution
          </Text>
          <GenreChart data={genreData} />
        </View>
      )}

      {monthlyData.length > 0 && (
        <View style={styles.section}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
            Monthly Activity
          </Text>
          <MonthlyChart data={monthlyData} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 24,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  section: {
    gap: 12,
  },
});
