import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#6d28d9' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bibliothèque',
          tabBarIcon: ({ color, size }) => <Ionicons name="library" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="citations"
        options={{
          title: 'Citations',
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color as string} size={size} />,
        }}
      />
    </Tabs>
  );
}
