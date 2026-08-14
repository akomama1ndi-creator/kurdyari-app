import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts, spacing, radius, shadow } from '../theme';

export default function NewsCard({ item }) {
  return (
    <View style={styles.card}>
      {item.image && (
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={250}
        />
      )}
      <Text style={styles.title}>{item.title}</Text>
      {item.summary ? <Text style={styles.summary}>{item.summary}</Text> : null}
      {item.youtube ? (
        <Pressable style={styles.videoBtn} onPress={() => Linking.openURL(item.youtube)}>
          <Text style={styles.videoBtnText}>▶ بینینی های‌لایت</Text>
        </Pressable>
      ) : null}
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardCream,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.hairline,
    ...shadow.card,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
    backgroundColor: colors.hairline,
  },
  title: {
    fontFamily: fonts.bodyBold,
    color: colors.inkCharcoal,
    fontSize: 15,
    textAlign: 'right',
    marginBottom: 4,
    lineHeight: 22,
  },
  summary: {
    fontFamily: fonts.body,
    color: colors.inkFaded,
    fontSize: 13,
    textAlign: 'right',
    lineHeight: 20,
  },
  time: {
    fontFamily: fonts.body,
    color: colors.mistGreen,
    fontSize: 11,
    textAlign: 'right',
    marginTop: spacing.sm,
  },
});
