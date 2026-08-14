import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

// A single pulsing block — the building unit for every skeleton shape below.
function Bone({ width, height, style }) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 650, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 650, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return <Animated.View style={[styles.bone, { width, height, opacity }, style]} />;
}

export function MatchCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.teamCol}>
          <Bone width={26} height={26} style={{ borderRadius: 13 }} />
          <Bone width={54} height={10} style={{ marginTop: 6 }} />
        </View>
        <Bone width={40} height={16} />
        <View style={styles.teamCol}>
          <Bone width={26} height={26} style={{ borderRadius: 13 }} />
          <Bone width={54} height={10} style={{ marginTop: 6 }} />
        </View>
      </View>
    </View>
  );
}

export function StandingsRowSkeleton() {
  return (
    <View style={styles.standRow}>
      <Bone width={20} height={20} style={{ borderRadius: 10 }} />
      <Bone width={110} height={12} />
      <Bone width={24} height={12} />
    </View>
  );
}

export function NewsCardSkeleton() {
  return (
    <View style={styles.card}>
      <Bone width="90%" height={14} style={{ marginBottom: 8 }} />
      <Bone width="70%" height={11} style={{ marginBottom: 6 }} />
      <Bone width="40%" height={11} />
    </View>
  );
}

// Renders N copies of a skeleton item — drop-in replacement for a loading list.
export function SkeletonList({ Item, count = 5 }) {
  return (
    <View style={{ padding: spacing.md }}>
      {Array.from({ length: count }).map((_, i) => (
        <Item key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bone: {
    backgroundColor: colors.hairline,
    borderRadius: 6,
  },
  card: {
    backgroundColor: colors.cardCream,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.hairline,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamCol: {
    flex: 1,
    alignItems: 'center',
  },
  standRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
  },
});
