import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts, spacing, radius, shadow } from '../theme';
import TeamBadge from './TeamBadge';

export default function FeaturedCarousel({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>بازی ویژە</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            {item.image && (
              <Image source={{ uri: item.image }} style={styles.image} contentFit="cover" cachePolicy="memory-disk" transition={250} />
            )}
            <View style={styles.body}>
              {item.competition ? <Text style={styles.competition}>{item.competition}</Text> : null}
              <View style={styles.teamsRow}>
                <TeamBadge name={item.homeTeam} size={22} />
                <Text style={styles.vs}>vs</Text>
                <TeamBadge name={item.awayTeam} size={22} />
              </View>
              <Text style={styles.teamsText}>{item.homeTeam} - {item.awayTeam}</Text>
              {item.matchTime ? <Text style={styles.time}>{item.matchTime}</Text> : null}
              {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.sm },
  label: {
    fontFamily: fonts.bodyBold,
    color: colors.mountainGreen,
    fontSize: 13,
    textAlign: 'right',
    marginBottom: spacing.xs,
  },
  scroll: { paddingBottom: spacing.xs, gap: spacing.sm },
  card: {
    width: 190,
    backgroundColor: colors.cardCream,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.sunGold,
    overflow: 'hidden',
    marginLeft: spacing.sm,
    ...shadow.card,
  },
  image: { width: '100%', height: 80, backgroundColor: colors.hairline },
  body: { padding: spacing.sm },
  competition: { fontFamily: fonts.body, color: colors.mistGreen, fontSize: 10.5, textAlign: 'right', marginBottom: 4 },
  teamsRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 },
  vs: { fontFamily: fonts.bodyBold, color: colors.inkFaded, fontSize: 11 },
  teamsText: { fontFamily: fonts.bodyMedium, color: colors.inkCharcoal, fontSize: 11.5, textAlign: 'center', marginBottom: 4 },
  time: { fontFamily: fonts.bodyMedium, color: colors.clayRed, fontSize: 11, textAlign: 'center' },
  note: { fontFamily: fonts.body, color: colors.inkFaded, fontSize: 10, textAlign: 'center', marginTop: 4 },
});
