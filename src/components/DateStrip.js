import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, fonts, spacing, radius } from '../theme';

const DAY_NAMES = ['یەکشەممە', 'دووشەممە', 'سێشەممە', 'چوارشەممە', 'پێنجشەممە', 'هەینی', 'شەممە'];

// Returns [{ date: 'YYYY-MM-DD', label, offset }] for offset -daysBack..+daysForward
export function buildDateRange(daysBack = 3, daysForward = 3) {
  const out = [];
  for (let offset = -daysBack; offset <= daysForward; offset++) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const date = d.toISOString().slice(0, 10);
    let label;
    if (offset === 0) label = 'ئەمڕۆ';
    else if (offset === 1) label = 'بەیانی';
    else if (offset === -1) label = 'دوێنێ';
    else label = `${DAY_NAMES[d.getDay()]} ${d.getDate()}`;
    out.push({ date, label, offset });
  }
  return out;
}

export default function DateStrip({ dates, activeDate, onChange }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.wrap}
    >
      {dates.map((d) => {
        const active = d.date === activeDate;
        return (
          <TouchableOpacity
            key={d.date}
            onPress={() => onChange(d.date)}
            style={[styles.chip, active && styles.chipActive]}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{d.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.stoneCream,
    borderWidth: 1,
    borderColor: colors.hairline,
    marginLeft: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.sunGold,
    borderColor: colors.sunGold,
  },
  chipText: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    fontSize: 12.5,
  },
  chipTextActive: {
    fontFamily: fonts.bodyBold,
    color: colors.mountainGreenDark,
  },
});
