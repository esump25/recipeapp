import { Stack } from 'expo-router';
import { useFonts, TheGirlNextDoor_400Regular } from '@expo-google-fonts/the-girl-next-door';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    GirlNextDoor: TheGirlNextDoor_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add-recipe" />
      <Stack.Screen name="recipe-detail" />
    </Stack>
  );
}