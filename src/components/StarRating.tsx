import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

interface StarRatingProps {
  rating: number;
  onChange: (n: number) => void;
  size?: number;
}

export default function StarRating({ rating, onChange, size = 28 }: StarRatingProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Pressable key={i} onPress={() => onChange(i)}>
          <MaterialCommunityIcons
            name={i <= rating ? 'star' : 'star-outline'}
            size={size}
            color={i <= rating ? theme.colors.primary : theme.colors.surfaceVariant}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
  },
});
