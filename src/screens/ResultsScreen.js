import React, { useState, useEffect, useCallback } from 'react';
import { View, SectionList, StyleSheet, Text, RefreshControl } from 'react-native';
import { colors, spacing, fonts } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import LeagueTabs from '../components/LeagueTabs';
import DateStrip, { buildDateRange } from '../components/DateStrip';
import MatchCard from '../components/MatchCard';
import { SkeletonList, MatchCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import FadeInView from '../components/FadeInView';
import { leagues } from '../data/mockData';
import { LEAGUE_IDS, fetchFixturesByDate, mapFixture } from '../api/footballApi';
import { subscribeToFeatured } from '../api/featuredApi';
import { subscribeToBanners } from '../api/bannersApi';
import FeaturedCarousel from '../components/FeaturedCarousel';
import BannerCarousel from '../components/BannerCarousel';

const DATES = buildDateRange(3, 3);

export default function ResultsScreen() {
  const [activeLeague, setActiveLeague] = useState('all');
  const [activeDate, setActiveDate] = useState(DATES.find((d) => d.offset === 0).date);
  const [sections, setSections] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubFeatured = subscribeToFeatured(setFeatured, () => {});
    const unsubBanners = subscribeToBanners(setBanners, () => {});
    return () => { unsubFeatured(); unsubBanners(); };
  }, []);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      if (activeLeague === 'all') {
        const results = await Promise.all(
          leagues.map(async (lg) => {
            const data = await fetchFixturesByDate(LEAGUE_IDS[lg.id], activeDate);
            return { league: lg, matches: data.map(mapFixture) };
          })
        );
        setSections(results.filter((r) => r.matches.length > 0).map((r) => ({ title: r.league.name, data: r.matches })));
      } else {
        const lg = leagues.find((l) => l.id === activeLeague);
        const data = await fetchFixturesByDate(LEAGUE_IDS[activeLeague], activeDate);
        const matches = data.map(mapFixture);
        setSections(matches.length ? [{ title: lg.name, data: matches }] : []);
      }
    } catch (e) {
      setError('هەڵەیەک ڕوویدا — API key و ئینتەرنێت پشکنین بکە');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeLeague, activeDate]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <FadeInView style={styles.screen}>
      <ScreenHeader title="کوردیاری" subtitle="ئەنجام و یاریی ڕاستەوخۆ" />
      <LeagueTabs activeId={activeLeague} onChange={setActiveLeague} showAll />
      <DateStrip dates={DATES} activeDate={activeDate} onChange={setActiveDate} />

      {loading && sections.length === 0 ? (
        <SkeletonList Item={MatchCardSkeleton} count={5} />
      ) : error ? (
        <Text style={styles.empty}>{error}</Text>
      ) : sections.length === 0 ? (
        <EmptyState title="یارییەک بۆ ئەم ڕۆژە نییە" subtitle="ڕۆژێکی دیکە هەڵبژێرە یان دواتر سەردانی ئێرە بکەرەوە" />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <BannerCarousel items={banners} />
              <FeaturedCarousel items={featured} />
            </>
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => load(true)} tintColor={colors.mountainGreen} />
          }
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionHeader}>{section.title}</Text>
          )}
          renderItem={({ item }) => <MatchCard match={item} />}
          stickySectionHeadersEnabled={false}
        />
      )}
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.stoneCream },
  list: { padding: spacing.md },
  sectionHeader: {
    fontFamily: fonts.bodyBold,
    color: colors.mountainGreen,
    fontSize: 13,
    textAlign: 'right',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  empty: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    textAlign: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
});
