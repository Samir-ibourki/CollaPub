import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import * as NativeSplashScreen from "expo-splash-screen";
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
import { COLORS } from "@/theme";

// Keep native splash visible until fonts finish loading
NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
  });

  const [splashDone, setSplashDone] = useState(false);

  const handleSplashDone = useCallback(() => {
    setSplashDone(true);
  }, []);

  const appReady = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (!appReady) return;
    NativeSplashScreen.hideAsync().catch(() => {});
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  return (
    <GestureHandlerRootView
      style={{
        flex: 1,
        backgroundColor: splashDone
          ? COLORS.light.introBackground
          : COLORS.dark.background,
      }}
    >
      <SafeAreaProvider>
        <StatusBar style={splashDone ? "dark" : "light"} />
        <View style={StyleSheet.absoluteFill}>
          <SplashOnboarding active={splashDone} />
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
