import { useCallback, useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Wordmark from "@/components/brand/Wordmark";
import { COLORS, MOTION, SPACING } from "@/theme";

const SPLASH_COLORS = COLORS.dark;
const EASE_OUT = Easing.bezier(...MOTION.easeOut);

const SPRING_SOFT = { mass: 0.9, damping: 15, stiffness: 140 };

export default function LoginScreen({ onLogin, onForgotPassword, onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const logoScale = useSharedValue(0.88);
  const logoOpacity = useSharedValue(0);
  const formOpacity = useSharedValue(0);
  const formY = useSharedValue(24);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 500, easing: EASE_OUT });
    logoScale.value = withSpring(1, SPRING_SOFT);

    formOpacity.value = withDelay(180, withTiming(1, { duration: 450, easing: EASE_OUT }));
    formY.value = withDelay(180, withSpring(0, SPRING_SOFT));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const formStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value,
    transform: [{ translateY: formY.value }],
  }));

  const handleLogin = useCallback(async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Replace with your real auth logic
      await new Promise((resolve) => setTimeout(resolve, 1200));
      onLogin?.({ email, password });
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }, [email, password, onLogin]);

  return (
    <View style={[styles.container, { backgroundColor: SPLASH_COLORS.background }]}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={20}
      >
        <View style={styles.content}>
          {/* Logo / Wordmark */}
          <Animated.View style={[styles.logoWrap, logoStyle]}>
            <Wordmark color={SPLASH_COLORS.text} accentColor={SPLASH_COLORS.accent} />
            <Text style={[styles.tagline, { color: SPLASH_COLORS.textSecondary }]}>
              Welcome back
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.form, formStyle]}>
            {/* Email */}
            <View style={styles.field}>
              <Text style={[styles.label, { color: SPLASH_COLORS.textSecondary }]}>
                Email
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: SPLASH_COLORS.surface,
                    borderColor: error ? "#ff6b6b" : SPLASH_COLORS.border,
                  },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={SPLASH_COLORS.textSecondary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: SPLASH_COLORS.text }]}
                  placeholder="you@example.com"
                  placeholderTextColor={SPLASH_COLORS.textTertiary}
                  value={email}
                  onChangeText={(t) => {
                    setEmail(t);
                    setError("");
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.field}>
              <Text style={[styles.label, { color: SPLASH_COLORS.textSecondary }]}>
                Password
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: SPLASH_COLORS.surface,
                    borderColor: error ? "#ff6b6b" : SPLASH_COLORS.border,
                  },
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={SPLASH_COLORS.textSecondary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: SPLASH_COLORS.text }]}
                  placeholder="••••••••"
                  placeholderTextColor={SPLASH_COLORS.textTertiary}
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    setError("");
                  }}
                  secureTextEntry={!showPassword}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <Pressable
                  onPress={() => setShowPassword((v) => !v)}
                  hitSlop={12}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={SPLASH_COLORS.textSecondary}
                  />
                </Pressable>
              </View>
            </View>

            {/* Error message */}
            {error ? (
              <Animated.Text
                entering={FadeInDown.duration(250)}
                style={styles.error}
              >
                {error}
              </Animated.Text>
            ) : null}

            {/* Forgot password */}
            <Pressable
              onPress={onForgotPassword}
              style={styles.forgotBtn}
              hitSlop={8}
            >
              <Text style={[styles.forgotText, { color: SPLASH_COLORS.accent }]}>
                Forgot password?
              </Text>
            </Pressable>

            {/* Login button */}
            <Pressable
              onPress={handleLogin}
              disabled={loading}
              style={({ pressed }) => [
                styles.loginBtn,
                {
                  backgroundColor: SPLASH_COLORS.accent,
                  opacity: loading ? 0.7 : pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginBtnText}>Log in</Text>
              )}
            </Pressable>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={[styles.line, { backgroundColor: SPLASH_COLORS.border }]} />
              <Text style={[styles.orText, { color: SPLASH_COLORS.textTertiary }]}>
                or
              </Text>
              <View style={[styles.line, { backgroundColor: SPLASH_COLORS.border }]} />
            </View>

            {/* Social buttons (optional) */}
            <View style={styles.socialRow}>
              <Pressable
                style={[
                  styles.socialBtn,
                  {
                    backgroundColor: SPLASH_COLORS.surface,
                    borderColor: SPLASH_COLORS.border,
                  },
                ]}
              >
                <Ionicons name="logo-google" size={20} color={SPLASH_COLORS.text} />
              </Pressable>
              <Pressable
                style={[
                  styles.socialBtn,
                  {
                    backgroundColor: SPLASH_COLORS.surface,
                    borderColor: SPLASH_COLORS.border,
                  },
                ]}
              >
                <Ionicons name="logo-apple" size={22} color={SPLASH_COLORS.text} />
              </Pressable>
            </View>
          </Animated.View>

          {/* Sign up link */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(500)}
            style={styles.footer}
          >
            <Text style={[styles.footerText, { color: SPLASH_COLORS.textSecondary }]}>
              Don’t have an account?{" "}
            </Text>
            <Pressable onPress={onSignUp} hitSlop={8}>
              <Text style={[styles.signUpText, { color: SPLASH_COLORS.accent }]}>
                Sign up
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: 80,
    paddingBottom: 40,
    justifyContent: "space-between",
  },
  logoWrap: {
    alignItems: "center",
    marginBottom: 40,
  },
  tagline: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  form: {
    flex: 1,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 54,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  eyeBtn: {
    padding: 4,
  },
  error: {
    color: "#ff6b6b",
    fontSize: 13,
    marginBottom: 8,
    marginTop: -6,
  },
  forgotBtn: {
    alignSelf: "flex-end",
    marginBottom: 24,
    marginTop: 4,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: "600",
  },
  loginBtn: {
    height: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  loginBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },
  line: {
    flex: 1,
    height: 1,
  },
  orText: {
    marginHorizontal: 14,
    fontSize: 13,
    fontWeight: "500",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  socialBtn: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
  },
  signUpText: {
    fontSize: 14,
    fontWeight: "700",
  },
});