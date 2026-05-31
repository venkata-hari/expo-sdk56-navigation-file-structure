import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
export default function TabLayout() {
  return (
   <Stack initialRouteName="(authscreens)">
    <Stack.Screen name="(authscreens)" options={{headerShown: false }}/>
    <Stack.Screen name='(drawer)'  options={{ headerShown: false }}/>
   </Stack>
  );
}
