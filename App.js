import 'react-native-gesture-handler';
import React from 'react';
import { I18nManager, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, NotoKufiArabic_700Bold, NotoKufiArabic_500Medium } from '@expo-google-fonts/noto-kufi-arabic';
import { Vazirmatn_400Regular, Vazirmatn_500Medium, Vazirmatn_700Bold } from '@expo-google-fonts/vazirmatn';
import BottomTabs from './src/navigation/BottomTabs';
import { colors } from './src/theme';

// Force right-to-left layout for Sorani Kurdish.
// NOTE: on first run you must fully close & reopen the app (not just reload)
// for this to take full effect — RTL is applied at native layout level.
if (!I18nManager.isRTL) {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
}

export default function App() {
  const [fontsLoaded] = useFonts({
    NotoKufiArabic_700Bold,
    NotoKufiArabic_500Medium,
    Vazirmatn_400Regular,
    Vazirmatn_500Medium,
    Vazirmatn_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.stoneCream }}>
        <ActivityIndicator color={colors.mountainGreen} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <BottomTabs />
    </NavigationContainer>
  );
}
