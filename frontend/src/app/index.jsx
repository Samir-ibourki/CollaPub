import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import SplashOnboarding from "@/components/SplashOnboarding";
import { useAuthStore } from "@/store/useAuthStore";
import { useTheme } from "@/theme";

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const splashDone = useAuthStore((s) => s.splashDone);

  if (!isAuthenticated) {
    return (
      <SplashOnboarding
        active={splashDone}
        onGetStarted={() => router.push("/register")}
        onSignIn={() => router.push("/login")}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.content, { color: colors.text }]}>hello world</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    fontSize: 18,
  },
});
