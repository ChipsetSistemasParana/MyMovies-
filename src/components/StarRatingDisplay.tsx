import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

interface StarRatingDisplayProps {
  rating: number | null;
  size?: number;
}

export default function StarRatingDisplay({ rating, size = 20 }: StarRatingDisplayProps) {
  const theme = useAppTheme();

  if (rating == null) {
    return (
      <Text style={{ color: theme.colors.onSurfaceVariant, fontSize: size * 0.65 }}>
        Not rated
      </Text>
    );
  }

  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((i) => (
        <MaterialCommunityIcons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={size}
          color={theme.colors.primary}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 2,
  },
});
