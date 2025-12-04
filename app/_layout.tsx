import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  // Mengatur agar rute default tetap bisa menangani deep linking
  // REKOMENDASI: Ubah ke 'login' agar sistem tahu ini titik awal kita sekarang
  initialRouteName: 'login',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* 1. Halaman Utama (Tabs) */}
        {/* headerShown: false agar header bawaan Stack tidak menumpuk dengan header Tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* 2. Halaman Login */}
        {/* headerShown: false agar tampilan Login full screen dan bersih */}
        <Stack.Screen name="login" options={{ headerShown: false }} />

        {/* 3. Halaman Register */}
        {/* Kita biarkan headernya ada (atau ganti titlenya) supaya muncul tombol Back (Panah Kiri) */}
        <Stack.Screen name="register" options={{ title: 'Buat Akun Baru' }} />

        {/* 4. Modal (Bawaan Template) */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}