import { useCallback, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import * as NativeSplashScreen from "expo-splash-screen";
import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import {
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
} from "@expo-google-fonts/outfit";
import {
  WorkSans_400Regular,
  WorkSans_500Medium,
  WorkSans_600SemiBold,
} from "@expo-google-fonts/work-sans";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SplashScreen from "@/components/SplashScreen";
import { useAuthStore } from "@/store/useAuthStore";
import { COLORS, useTheme } from "@/theme";

const queryClient = new QueryClient();

// Keep native splash visible until fonts finish loading
NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const pathname = usePathname();
  const { colors, isDark } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
  });

  const splashDone = useAuthStore((s) => s.splashDone);
  const setSplashDone = useAuthStore((s) => s.setSplashDone);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const handleSplashDone = useCallback(() => {
    setSplashDone();
  }, [setSplashDone]);

  const appReady = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (!appReady) return;
    NativeSplashScreen.hideAsync().catch(() => {});
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  const showingOnboarding = pathname === "/" && !isAuthenticated;
  const isAuthRoute = pathname === "/login" || pathname === "/register";

  const rootBg = isAuthRoute
    ? "#F8F8FA"
    : !showingOnboarding
      ? colors.background
      : splashDone
        ? COLORS.light.introBackground
        : COLORS.dark.background;

  const statusBarStyle = isAuthRoute
    ? "dark"
    : !showingOnboarding
      ? isDark
        ? "light"
        : "dark"
      : splashDone
        ? "dark"
        : "light";

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: rootBg }}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <StatusBar style={statusBarStyle} />
          <View style={StyleSheet.absoluteFill}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="(auth)" />
            </Stack>
            {!splashDone && (
              <View style={StyleSheet.absoluteFill}>
                <SplashScreen ready={appReady} onDone={handleSplashDone} />
              </View>
            )}
          </View>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
