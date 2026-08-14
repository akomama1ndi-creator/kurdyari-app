import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, fonts, spacing, radius } from '../theme';
import { leagues } from '../data/mockData';

export default function LeagueTabs({ activeId, onChange, showAll = true }) {
  const items = showAll ? [{ id: 'all', name: 'هەموو' }, ...leagues] : leagues;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.wrap}
    >
      {items.map((lg) => {
        const active = lg.id === activeId;
        return (
          <TouchableOpacity
            key={lg.id}
            onPress={() => onChange(lg.id)}
            style={[styles.chip, active && styles.chipActive]}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{lg.name}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.cardCream,
    borderWidth: 1,
    borderColor: colors.hairline,
    marginLeft: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.mountainGreen,
    borderColor: colors.mountainGreen,
  },
  chipText: {
    fontFamily: fonts.bodyMedium,
    color: colors.inkCharcoal,
    fontSize: 13,
  },
  chipTextActive: {
    color: colors.sunGold,
  },
});
