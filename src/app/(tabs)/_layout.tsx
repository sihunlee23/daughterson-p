import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';
import { colors } from '../../theme/colors';

const icon = (emoji: string) => () => <Text style={{ fontSize: 22 }}>{emoji}</Text>;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.coral,
        tabBarInactiveTintColor: colors.hint,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 64, paddingTop: 6 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: '홈', tabBarIcon: icon('🏠') }} />
      <Tabs.Screen name="chat" options={{ title: '대화', tabBarIcon: icon('💬') }} />
      <Tabs.Screen name="safety" options={{ title: '안심', tabBarIcon: icon('🛡') }} />
      <Tabs.Screen name="settings" options={{ title: '설정', tabBarIcon: icon('⚙') }} />
    </Tabs>
  );
}
