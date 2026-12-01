import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import * as NativeSplashScreen from "expo-splash-screen";
import { Stack, useRouter } from "expo-router";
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
import SplashOnboarding from "@/components/SplashOnboarding";
import SplashScreen from "@/components/SplashScreen";
import { COLORS, useTheme } from "@/theme";

const queryClient = new QueryClient();

// Keep native splash visible until fonts finish loading
NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
  });

  const [splashDone, setSplashDone] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleSplashDone = useCallback(() => {
    setSplashDone(true);
  }, []);

  const handleGetStarted = useCallback(() => {
    router.replace("/register");
    setIntroDone(true);
  }, [router]);

  const handleSignIn = useCallback(() => {
    router.replace("/login");
    setIntroDone(true);
  }, [router]);

  const appReady = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (!appReady) return;
    NativeSplashScreen.hideAsync().catch(() => {});
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  const rootBg = introDone
    ? colors.background
    : splashDone
      ? COLORS.light.introBackground
      : COLORS.dark.background;

  const statusBarStyle = introDone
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
            {!introDone && (
              <View style={StyleSheet.absoluteFill}>
                <SplashOnboarding
                  active={splashDone}
                  onGetStarted={handleGetStarted}
                  onSignIn={handleSignIn}
                />
              </View>
            )}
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
