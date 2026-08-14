import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, fonts, spacing } from '../theme';
import RojBadge from './RojBadge';
import MountainDivider from './MountainDivider';

const { width } = Dimensions.get('window');

export default function ScreenHeader({ title, subtitle }) {
  return (
    <View>
      <View style={styles.top}>
        <RojBadge size={30} />
        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      <MountainDivider width={width} height={20} color={colors.stoneCream} />
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: colors.mountainGreen,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  textWrap: { marginRight: spacing.sm },
  title: {
    fontFamily: fonts.display,
    color: colors.stoneCream,
    fontSize: 22,
  },
  subtitle: {
    fontFamily: fonts.body,
    color: colors.mistGreen,
    fontSize: 12,
    marginTop: 2,
  },
});
