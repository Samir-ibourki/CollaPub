import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { GoogleMark } from "@/components/auth/AuthSvg";
import FormInput from "@/components/auth/FormInput";
import { getApiErrorMessage, useLogin } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/useAuthStore";
import useUserStore from "@/store/useStore";
import { FONTS } from "@/theme";
import { AUTH_COLORS, inputStyles } from "@/theme/inputStyles";
import { IMG } from "@/utils/data";
import { loginSchema } from "@/utils/ValidationZod";

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const passwordRef = useRef(null);

  const heroHeight = Math.round(Math.min(Math.max(height * 0.37, 250), 340));

  const [serverError, setServerError] = useState("");
  const { mutateAsync: loginUser, isPending } = useLogin();
  const setOnboardingComplete = useAuthStore((s) => s.setOnboardingComplete);
  const { showPassword, setShowPassword } = useUserStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    if (isPending) return;
    setServerError("");

    try {
      await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      setOnboardingComplete();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.replace("/");
    } catch (err) {
      setServerError(
        getApiErrorMessage(err, "Invalid email or password. Please try again."),
      );
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
  };

  const onInvalid = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  };

  const handleSocial = (provider) => {
    Haptics.selectionAsync().catch(() => {});
    Alert.alert("Coming soon", `Sign in with ${provider} is not available yet.`);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* ===== HERO ===== */}
          <View style={[styles.heroWrap, { height: heroHeight }]}>
            <Image
              source={IMG.loginHero}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition="top"
            />

            {/* Soft fade into sheet */}
            <LinearGradient
              colors={[
                "transparent",
                "rgba(250,250,250,0.3)",
                "rgba(250,250,250,0.85)",
                AUTH_COLORS.background,
              ]}
              locations={[0.4, 0.65, 0.88, 1]}
              style={StyleSheet.absoluteFill}
            />

            {/* Top bar */}
            <View style={[styles.heroTopBar, { top: insets.top + 8 }]}>
              {router.canGoBack() ? (
                <Pressable
                  onPress={() => router.back()}
                  hitSlop={10}
                  style={({ pressed }) => [
                    styles.backBtn,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Ionicons name="chevron-back" size={20} color="#111" />
                </Pressable>
              ) : (
                <View style={{ width: 38 }} />
              )}

              <Text style={styles.brand}>COLLAPUB</Text>
              <View style={{ width: 38 }} />
            </View>
          </View>

          {/* ===== SHEET ===== */}
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, 20) + 12 },
            ]}
          >
            {/* Header */}
            <Animated.View
              entering={reduced ? undefined : FadeInDown.duration(400)}
              style={styles.header}
            >
              <Text style={styles.title}>
                Welcome{"\n"}back
                <Text style={styles.dot}>.</Text>
              </Text>
              <Text style={styles.subtitle}>
                Sign in to discover your next collaboration.
              </Text>
            </Animated.View>

            {/* Form */}
            <Animated.View
              entering={reduced ? undefined : FadeInDown.delay(80).duration(420)}
            >
              {serverError ? (
                <View style={styles.errorBanner}>
                  <Ionicons name="alert-circle" size={17} color={AUTH_COLORS.danger} />
                  <Text style={styles.errorText}>{serverError}</Text>
                </View>
              ) : null}

              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    iconName="mail-outline"
                    placeholder="Email address"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.email?.message}
                    keyboardType="email-address"
                    returnKeyType="next"
                    onSubmitEditing={() => passwordRef.current?.focus()}
                    blurOnSubmit={false}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    inputRef={passwordRef}
                    iconName="lock-closed-outline"
                    placeholder="Password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    secureTextEntry
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    returnKeyType="done"
                    onSubmitEditing={handleSubmit(onSubmit, onInvalid)}
                  />
                )}
              />

              {/* Forgot */}
              <Pressable
                onPress={() =>
                  Alert.alert("Coming soon", "Password reset is not available yet.")
                }
                style={styles.forgotBtn}
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>

              {/* Primary button */}
              <Pressable
                onPress={handleSubmit(onSubmit, onInvalid)}
                disabled={isPending}
                style={({ pressed }) => [
                  styles.primaryBtn,
                  isPending && { opacity: 0.75 },
                  pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
                ]}
              >
                {isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <View style={styles.primaryRow}>
                    <Text style={styles.primaryText}>Sign in</Text>
                    <Ionicons name="arrow-forward" size={18} color="#fff" />
                  </View>
                )}
              </Pressable>

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={styles.orText}>or continue with</Text>
                <View style={styles.line} />
              </View>

              {/* Social */}
              <View style={styles.socialRow}>
                <Pressable
                  onPress={() => handleSocial("Google")}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <GoogleMark size={18} />
                  <Text style={styles.socialText}>Google</Text>
                </Pressable>

                <Pressable
                  onPress={() => handleSocial("Apple")}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Ionicons name="logo-apple" size={19} color="#111" />
                  <Text style={styles.socialText}>Apple</Text>
                </Pressable>
              </View>
            </Animated.View>

            <View style={styles.spacer} />

            {/* Footer */}
            <Pressable
              onPress={() => router.replace("/register")}
              style={({ pressed }) => [
                styles.footer,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={styles.footerText}>
                New to CollaPub?{" "}
                <Text style={styles.footerLink}>Create account</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: AUTH_COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Hero
  heroWrap: {
    width: "100%",
    position: "relative",
    overflow: "hidden",
  },
  heroTopBar: {
    position: "absolute",
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    fontFamily: FONTS.headingBold,
    fontSize: 13,
    letterSpacing: 3.5,
    color: "#111",
  },

  // Sheet
  sheet: {
    flex: 1,
    marginTop: -36,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: AUTH_COLORS.background,
    paddingHorizontal: 24,
    paddingTop: 28,
  },

  // Header
  header: {
    marginBottom: 28,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1.4,
    color: "#111",
  },
  dot: {
    color: AUTH_COLORS.violet,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
    color: AUTH_COLORS.textSecondary,
    marginTop: 8,
  },

  // Error
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: AUTH_COLORS.dangerBg,
    borderRadius: 14,
    padding: 13,
    marginBottom: 16,
  },
  errorText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    color: AUTH_COLORS.danger,
  },

  // Forgot
  forgotBtn: {
    alignSelf: "flex-end",
    marginTop: 4,
    marginBottom: 22,
    paddingVertical: 4,
  },
  forgotText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 14,
    color: AUTH_COLORS.violet,
  },

  // Primary
  primaryBtn: {
    height: 56,
    borderRadius: 28,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  primaryText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    color: "#fff",
  },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 26,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  orText: {
    marginHorizontal: 14,
    fontFamily: FONTS.body,
    fontSize: 13,
    color: "#9CA3AF",
  },

  // Social
  socialRow: {
    flexDirection: "row",
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  socialText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    color: "#111",
  },

  spacer: {
    flexGrow: 1,
    minHeight: 20,
  },

  // Footer
  footer: {
    alignItems: "center",
    paddingVertical: 8,
  },
  footerText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: AUTH_COLORS.textSecondary,
  },
  footerLink: {
    fontFamily: FONTS.bodySemiBold,
    color: AUTH_COLORS.violet,
  },
});