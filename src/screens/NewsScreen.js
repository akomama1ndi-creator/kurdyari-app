import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { colors, spacing, fonts } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import NewsCard from '../components/NewsCard';
import { SkeletonList, NewsCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import FadeInView from '../components/FadeInView';
import { subscribeToNews } from '../api/newsApi';

// News now comes live from Firestore — the same 'news' collection the admin
// panel (kurdyari-admin) writes to. Add a news item there and it shows up
// here automatically, no app update needed.
export default function NewsScreen() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToNews(
      (items) => { setNews(items); setLoading(false); },
      (err) => { setError('هەڵەیەک ڕوویدا لە هێنانی هەواڵ'); setLoading(false); }
    );
    return unsubscribe;
  }, []);

  return (
    <FadeInView style={styles.screen}>
      <ScreenHeader title="هەواڵ" subtitle="نوێترین هەواڵی فۆتبۆڵ" />
      {loading ? (
        <SkeletonList Item={NewsCardSkeleton} count={4} />
      ) : error ? (
        <Text style={styles.empty}>{error}</Text>
      ) : news.length === 0 ? (
        <EmptyState title="هێشتا هەواڵێک نییە" subtitle="لە پەنێڵی بەڕێوەبردن هەواڵ زیاد بکە" />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(n) => n.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <NewsCard item={item} />}
        />
      )}
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.stoneCream },
  list: { padding: spacing.md },
  empty: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    textAlign: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
});
