import React, { useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { colors, fonts, spacing, radius, shadow } from '../theme';
import RojBadge from './RojBadge';
import TeamBadge from './TeamBadge';

export default function MatchCard({ match, onPress }) {
  const isLive = match.status === 'live';
  const isFinished = match.status === 'finished';
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 40 }).start();
  const pressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={[styles.card, isLive && styles.cardLive, { transform: [{ scale }] }]}>
        <View style={styles.statusCol}>
          {isLive && (
            <View style={styles.liveRow}>
              <RojBadge size={14} pulse color={colors.sunGold} />
              <Text style={styles.liveText}>{match.minute}'</Text>
            </View>
          )}
          {isFinished && <Text style={styles.finishedText}>تەواو</Text>}
          {match.status === 'scheduled' && <Text style={styles.timeText}>{match.time}</Text>}
        </View>

        <View style={styles.teams}>
          <View style={styles.teamRow}>
            <View style={styles.teamLeft}>
              <TeamBadge name={match.home.name} logo={match.home.logo} size={20} />
              <Text style={styles.teamName}>{match.home.name}</Text>
            </View>
            <Text style={styles.score}>{match.home.score ?? '-'}</Text>
          </View>
          <View style={styles.teamRow}>
            <View style={styles.teamLeft}>
              <TeamBadge name={match.away.name} logo={match.away.logo} size={20} />
              <Text style={styles.teamName}>{match.away.name}</Text>
            </View>
            <Text style={styles.score}>{match.away.score ?? '-'}</Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row-reverse',
    backgroundColor: colors.cardCream,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.hairline,
    ...shadow.card,
  },
  cardLive: {
    borderColor: colors.sunGold,
    borderWidth: 1.5,
  },
  statusCol: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveRow: { alignItems: 'center' },
  liveText: {
    fontFamily: fonts.bodyBold,
    color: colors.clayRed,
    fontSize: 12,
    marginTop: 2,
  },
  finishedText: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    fontSize: 12,
  },
  timeText: {
    fontFamily: fonts.bodyMedium,
    color: colors.mistGreen,
    fontSize: 13,
  },
  teams: {
    flex: 1,
    marginRight: spacing.sm,
  },
  teamRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 3,
  },
  teamLeft: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  teamName: {
    fontFamily: fonts.bodyMedium,
    color: colors.inkCharcoal,
    fontSize: 15,
    textAlign: 'right',
    flexShrink: 1,
  },
  score: {
    fontFamily: fonts.display,
    color: colors.inkCharcoal,
    fontSize: 16,
    minWidth: 24,
    textAlign: 'center',
  },
});
