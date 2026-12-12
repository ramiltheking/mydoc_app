import { Stack } from 'expo-router';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function Layout() {
  const [loaded, error] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold });
  if (!loaded && !error) return null;
  return <SafeAreaProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown:false, animation: 'slide_from_right', contentStyle:{ backgroundColor:'#FDF7FC' } }} /></SafeAreaProvider>;
}
