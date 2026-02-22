import React from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

interface PosterImageProps {
  uri: string | null;
  width: number;
  height: number;
  style?: StyleProp<ViewStyle>;
}

export default function PosterImage({ uri, width, height, style }: PosterImageProps) {
  const theme = useAppTheme();

  if (!uri) {
    return (
      <View
        style={[
          styles.placeholder,
          {
            width,
            height,
            backgroundColor: theme.colors.surfaceVariant,
          },
          style,
        ]}
      >
        <MaterialCommunityIcons
          name="movie-outline"
          size={width * 0.4}
          color={theme.colors.onSurfaceVariant}
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={{ width, height, borderRadius: 8 }}
      contentFit="cover"
      cachePolicy="memory-disk"
    />
  );
}

const styles = StyleSheet.create({
  placeholder: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
