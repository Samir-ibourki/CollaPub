import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/theme";

export default function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Register screen</Text>

      <Pressable
        onPress={() => router.replace("/login")}
        style={[styles.btn, { borderColor: colors.borderStrong }]}
      >
        <Text style={[styles.btnText, { color: colors.text }]}>
          Go to Login
        </Text>
      </Pressable>

      {router.canGoBack() && (
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={{ color: colors.textSecondary }}>Back</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
  },
  btn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  btnText: {
    fontSize: 15,
    fontWeight: "500",
  },
  backBtn: {
    padding: 10,
  },
});
