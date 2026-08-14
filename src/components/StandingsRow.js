import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '../theme';
import TeamBadge from './TeamBadge';

export default function StandingsRow({ row, isTop }) {
  return (
    <View style={[styles.row, isTop && styles.rowTop]}>
      <Text style={styles.pts}>{row.pts}</Text>
      <Text style={styles.stat}>{row.gd > 0 ? `+${row.gd}` : row.gd}</Text>
      <Text style={styles.stat}>{row.p}</Text>
      <View style={styles.teamCol}>
        <TeamBadge name={row.team} logo={row.logo} size={18} />
        <Text style={styles.team}>{row.team}</Text>
      </View>
      <View style={[styles.posBadge, isTop && styles.posBadgeTop]}>
        <Text style={[styles.posText, isTop && styles.posTextTop]}>{row.pos}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
  },
  rowTop: {
    backgroundColor: 'rgba(232,163,61,0.10)',
  },
  posBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.stoneCream,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  posBadgeTop: { backgroundColor: colors.mountainGreen },
  posText: { fontFamily: fonts.bodyBold, color: colors.inkCharcoal, fontSize: 13 },
  posTextTop: { color: colors.sunGold },
  teamCol: {
    flex: 1,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    marginRight: spacing.sm,
  },
  team: {
    fontFamily: fonts.bodyMedium,
    color: colors.inkCharcoal,
    fontSize: 14,
    textAlign: 'right',
    flexShrink: 1,
  },
  stat: {
    width: 30,
    textAlign: 'center',
    fontFamily: fonts.body,
    color: colors.inkFaded,
    fontSize: 13,
  },
  pts: {
    width: 34,
    textAlign: 'center',
    fontFamily: fonts.bodyBold,
    color: colors.mountainGreen,
    fontSize: 14,
  },
});
