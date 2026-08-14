import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts } from '../theme';

// Rough per-team accent colors for the placeholder badge, keyed by team name.
// This placeholder stays visible underneath the real logo at all times — it's
// what's shown while the logo is loading, and what's shown permanently if the
// logo URL is missing or fails to load.
const FALLBACK_COLORS = {
  'Manchester City': '#6CABDD', Arsenal: '#EF0107', Liverpool: '#C8102E', Chelsea: '#034694',
  'Real Madrid': '#1A3D7C', Barcelona: '#A50044', 'Bayern Munich': '#DC052D', 'Borussia Dortmund': '#FDE100',
};

export default function TeamBadge({ name, logo, size = 22 }) {
  const [failed, setFailed] = useState(false);
  const color = FALLBACK_COLORS[name] || colors.mistGreen;
  const initials = (name || '?').slice(0, 2);

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          styles.circle,
          { position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        ]}
      >
        <Text style={[styles.text, { fontSize: size * 0.38 }]}>{initials}</Text>
      </View>

      {logo && !failed && (
        <Image
          source={{ uri: logo }}
          style={{ position: 'absolute', width: size, height: size }}
          contentFit="contain"
          cachePolicy="memory-disk"
          transition={250}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { fontFamily: fonts.display, color: '#fff' },
});
