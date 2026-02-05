import { useTheme } from '@/context/themeContext';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function RootLayout() {

  const { colors } = useTheme();

  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: colors.principalColor,
      tabBarStyle: { backgroundColor: colors.principalBackground },
      headerStyle: { backgroundColor: colors.principalBackground },
      headerTintColor: colors.principalText,
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: 'Task',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="clipboard" color={color} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="bell" color={color} />,
        }}
      />
      <Tabs.Screen
        name="location"
        options={{
          title: 'Location',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="location-arrow" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="gear" color={color} />,
        }}
      />
    </Tabs>
  );
}