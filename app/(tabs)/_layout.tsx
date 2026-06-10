import { Tabs } from 'expo-router';

import { DockTabBar } from '@/components/DockTabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <DockTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="calendar" />
    </Tabs>
  );
}
