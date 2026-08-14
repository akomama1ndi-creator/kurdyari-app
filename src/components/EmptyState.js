import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, fonts, spacing } from '../theme';

// A simple deflated-ball illustration — friendlier than a bare text line.
function EmptyBallIcon({ size = 64 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Circle cx="32" cy="34" r="22" fill={colors.hairline} />
      <Path
        d="M32 20 L40 27 L37 37 L27 37 L24 27 Z"
        fill={colors.mistGreen}
        opacity={0.6}
      />
      <Path
        d="M14 50 Q32 58 50 50"
        stroke={colors.mistGreen}
        strokeWidth={2}
        fill="none"
        opacity={0.4}
      />
    </Svg>
  );
}

export default function EmptyState({ title, subtitle }) {
  return (
    <View style={styles.wrap}>
      <EmptyBallIcon />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 1.5,
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontFamily: fonts.bodyBold,
    color: colors.inkCharcoal,
    fontSize: 14,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    fontSize: 12,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
