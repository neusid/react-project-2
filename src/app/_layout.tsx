import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: 'Menu Utama', headerShown: false }}
        />

        <Stack.Screen
          name="screen/home"
          options={{ title: 'Halaman Home', headerShown: true }}
        />

        <Stack.Screen name="screen/home_page" options={{ title: 'Home Page', headerShown: true }} />
        <Stack.Screen name="screen/product_details" options={{ title: 'produc_detail', headerShown: true }} />
      </Stack>

    </ThemeProvider>
  );
}