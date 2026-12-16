import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AgentProvider } from '../state/agentStore';
import { SettingsProvider } from '../state/settings';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AgentProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false }} />
        </AgentProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
