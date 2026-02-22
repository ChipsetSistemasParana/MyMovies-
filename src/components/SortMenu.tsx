import React, { useState } from 'react';
import { Menu, IconButton } from 'react-native-paper';

interface SortMenuProps {
  value: string;
  onChange: (value: string) => void;
}

const SORT_OPTIONS = [
  { label: 'Date Added', value: 'date_added' },
  { label: 'Title A-Z', value: 'title_asc' },
  { label: 'User Rating', value: 'user_rating' },
  { label: 'TMDB Rating', value: 'imdb_rating' },
];

export default function SortMenu({ value, onChange }: SortMenuProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Menu
      visible={visible}
      onDismiss={() => setVisible(false)}
      anchor={
        <IconButton icon="sort" onPress={() => setVisible(true)} />
      }
    >
      {SORT_OPTIONS.map((option) => (
        <Menu.Item
          key={option.value}
          title={option.label}
          leadingIcon={value === option.value ? 'check' : undefined}
          onPress={() => {
            onChange(option.value);
            setVisible(false);
          }}
        />
      ))}
    </Menu>
  );
}
