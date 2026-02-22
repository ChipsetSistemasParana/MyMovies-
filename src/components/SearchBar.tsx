import React, { useState, useEffect } from 'react';
import { Searchbar } from 'react-native-paper';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChangeText, placeholder }: SearchBarProps) {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (internalValue !== value) {
        onChangeText(internalValue);
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [internalValue]);

  return (
    <Searchbar
      value={internalValue}
      onChangeText={setInternalValue}
      placeholder={placeholder}
      style={{ flex: 1 }}
    />
  );
}
