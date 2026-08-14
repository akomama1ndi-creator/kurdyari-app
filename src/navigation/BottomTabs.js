import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, fonts } from '../theme';
import ResultsScreen from '../screens/ResultsScreen';
import StandingsScreen from '../screens/StandingsScreen';
import NewsScreen from '../screens/NewsScreen';

const Tab = createBottomTabNavigator();

// Simple emoji glyphs so we don't need an extra icon package for the MVP.
const ICONS = { Results: '⚽', Standings: '📊', News: '📰' };

export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Results"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.mountainGreen,
        tabBarInactiveTintColor: colors.inkFaded,
        tabBarStyle: { backgroundColor: colors.cardCream, borderTopColor: colors.hairline },
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: 11 },
        tabBarIcon: () => <Text style={{ fontSize: 18 }}>{ICONS[route.name]}</Text>,
      })}
    >
      <Tab.Screen name="News" component={NewsScreen} options={{ tabBarLabel: 'هەواڵ' }} />
      <Tab.Screen name="Standings" component={StandingsScreen} options={{ tabBarLabel: 'خشتە' }} />
      <Tab.Screen name="Results" component={ResultsScreen} options={{ tabBarLabel: 'ئەنجامەکان' }} />
    </Tab.Navigator>
  );
}
