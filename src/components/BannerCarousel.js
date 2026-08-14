import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Linking, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts, spacing, radius } from '../theme';

const CARD_WIDTH = Dimensions.get('window').width - spacing.md * 2;

export default function BannerCarousel({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.wrap}
      contentContainerStyle={styles.scroll}
    >
      {items.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => item.link && Linking.openURL(item.link)}
          style={styles.card}
        >
          <Image source={{ uri: item.image }} style={styles.image} contentFit="cover" cachePolicy="memory-disk" transition={250} />
          {item.title ? (
            <View style={styles.overlay}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
          ) : null}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.sm },
  scroll: {},
  card: {
    width: CARD_WIDTH,
    height: 130,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.hairline,
  },
  image: { width: '100%', height: '100%' },
  overlay: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(18,15,10,0.55)',
    padding: spacing.sm,
  },
  title: {
    fontFamily: fonts.bodyBold,
    color: '#fff',
    fontSize: 13,
    textAlign: 'right',
  },
});
