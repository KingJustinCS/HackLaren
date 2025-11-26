import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { EventFilter } from '@/hooks/useEventCatalogue';

type Props = {
  filters: readonly EventFilter[];
  active: EventFilter;
  onSelect: (value: EventFilter) => void;
};

export function FilterChips({ filters, active, onSelect }: Props) {
  return (
    <View style={styles.row}>
      {filters.map((filter) => {
        const isActive = filter === active;
        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            style={[styles.chip, isActive && styles.chipActive]}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>{filter}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 16,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  chipActive: {
    backgroundColor: Colors.light.accentSoft,
    borderColor: Colors.light.accent,
  },
  text: {
    fontSize: 14,
    color: Colors.light.muted,
    letterSpacing: 0.3,
  },
  textActive: {
    color: Colors.light.accent,
    fontWeight: '600',
  },
});

