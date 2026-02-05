import { ThemeProvider, useTheme } from '@/context/themeContext';
import { useFonts } from 'expo-font';
import { Stack } from "expo-router";

function RootLayoutNav() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.principalBackground },
        headerTintColor: colors.principalText,
      }}
    >
      {/* Los tabs */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* Pantallas sin tabs */}
      <Stack.Screen
        name="DarkLightSwitch"
        options={{
          title: 'Switch'
        }}
      />

      <Stack.Screen
        name="TaskOpen"
        options={{
          title: 'Task'
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {

  const [loaded] = useFonts({
    PaytoneOne: require('../assets/fonts/PaytoneOne-Regular.ttf'),
    Inter: require('../assets/fonts/Inter-VariableFont_opsz,wght.ttf'),
    Roboto: require('../assets/fonts/Roboto-VariableFont_wdth,wght.ttf'),
  });

  return (
    <ThemeProvider>
      <RootLayoutNav />
    </ThemeProvider>
  );
}