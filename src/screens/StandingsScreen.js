import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, StyleSheet, Text, RefreshControl } from 'react-native';
import { colors, spacing, fonts } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import LeagueTabs from '../components/LeagueTabs';
import StandingsRow from '../components/StandingsRow';
import { SkeletonList, StandingsRowSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import FadeInView from '../components/FadeInView';
import { LEAGUE_IDS, fetchStandings, mapStandingsRow } from '../api/footballApi';

export default function StandingsScreen() {
  const [activeLeague, setActiveLeague] = useState('epl');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      const data = await fetchStandings(LEAGUE_IDS[activeLeague]);
      const table = data?.[0]?.league?.standings?.[0] || [];
      setRows(table.map(mapStandingsRow));
    } catch (e) {
      setError('هەڵەیەک ڕوویدا — API key و ئینتەرنێت پشکنین بکە');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeLeague]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <FadeInView style={styles.screen}>
      <ScreenHeader title="خشتەی پێشبڕکێ" subtitle="ڕیزبەندی تیمەکان" />
      <LeagueTabs activeId={activeLeague} onChange={setActiveLeague} showAll={false} />

      {loading && rows.length === 0 ? (
        <SkeletonList Item={StandingsRowSkeleton} count={8} />
      ) : error ? (
        <Text style={styles.empty}>{error}</Text>
      ) : rows.length === 0 ? (
        <EmptyState title="خشتەیەک بۆ ئەم لیگە بەردەست نییە" />
      ) : (
        <>
          <View style={styles.headRow}>
            <Text style={styles.headPts}>خاڵ</Text>
            <Text style={styles.headStat}>+/-</Text>
            <Text style={styles.headStat}>یاری</Text>
            <Text style={styles.headTeam}>تیم</Text>
            <Text style={styles.headPos}>#</Text>
          </View>
          <FlatList
            data={rows}
            keyExtractor={(r) => String(r.pos)}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={() => load(true)} tintColor={colors.mountainGreen} />
            }
            renderItem={({ item }) => <StandingsRow row={item} isTop={item.pos <= 4} />}
          />
        </>
      )}
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.stoneCream },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.md },
  empty: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    textAlign: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headPts: { width: 34, textAlign: 'center', fontFamily: fonts.bodyMedium, color: colors.inkFaded, fontSize: 11 },
  headStat: { width: 30, textAlign: 'center', fontFamily: fonts.bodyMedium, color: colors.inkFaded, fontSize: 11 },
  headTeam: { flex: 1, textAlign: 'right', marginRight: spacing.sm, fontFamily: fonts.bodyMedium, color: colors.inkFaded, fontSize: 11 },
  headPos: { width: 26, textAlign: 'center', marginLeft: spacing.sm, fontFamily: fonts.bodyMedium, color: colors.inkFaded, fontSize: 11 },
});
