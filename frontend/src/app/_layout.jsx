import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import * as NativeSplashScreen from "expo-splash-screen";
import { Slot } from "expo-router";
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
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SplashOnboarding from "@/components/SplashOnboarding";
import SplashScreen from "@/components/SplashScreen";
import { COLORS, useTheme } from "@/theme";

// Keep native splash visible until fonts finish loading
NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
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

  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
  }, []);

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
      <SafeAreaProvider>
        <StatusBar style={statusBarStyle} />
        <View style={StyleSheet.absoluteFill}>
          {introDone ? (
            <Slot />
          ) : (
            <SplashOnboarding
              active={splashDone}
              onGetStarted={handleIntroDone}
              onSignIn={handleIntroDone}
            />
          )}
          {!splashDone && (
            <View style={StyleSheet.absoluteFill}>
              <SplashScreen ready={appReady} onDone={handleSplashDone} />
            </View>
          )}
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
