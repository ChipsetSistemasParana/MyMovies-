import React from 'react';
import { Chip } from 'react-native-paper';

interface GenreChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function GenreChip({ label, selected, onPress }: GenreChipProps) {
  return (
    <Chip
      selected={selected}
      onPress={onPress}
      mode={selected ? 'flat' : 'outlined'}
      compact
    >
      {label}
    </Chip>
  );
}
