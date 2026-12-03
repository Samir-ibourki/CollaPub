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
} from "react-native";
import * as Haptics from "expo-haptics";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import {
  CollaPubInlineBrand,
  GoogleMark,
  VioletCornerRibbon,
} from "@/components/auth/AuthSvg";
import FormInput from "@/components/auth/FormInput";
import { getApiErrorMessage, useLogin } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/useAuthStore";
import useUserStore from "@/store/useStore";
import { FONTS } from "@/theme";
import { AUTH_COLORS, inputStyles } from "@/theme/inputStyles";
import { loginSchema } from "@/utils/ValidationZod";

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const passwordRef = useRef(null);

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
      <VioletCornerRibbon />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[
            styles.content,
            {
              paddingTop: insets.top + 38,
              paddingBottom: Math.max(insets.bottom, 16) + 18,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={reduced ? undefined : FadeInDown.duration(340)}>
            <CollaPubInlineBrand />
          </Animated.View>

          <Animated.View
            entering={reduced ? undefined : FadeInDown.delay(60).duration(380)}
            style={styles.header}
          >
            <Text style={styles.title} accessibilityRole="header">
              Welcome back
            </Text>
            <Text style={styles.subtitle}>
              Sign in to continue your journey
            </Text>
          </Animated.View>

          <Animated.View
            entering={reduced ? undefined : FadeInDown.delay(110).duration(400)}
          >
            {serverError ? (
              <View style={styles.errorBanner} accessibilityRole="alert">
                <Ionicons name="alert-circle" size={18} color={AUTH_COLORS.danger} />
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

            <View style={styles.forgotRow}>
              <Pressable
                onPress={() =>
                  Alert.alert("Coming soon", "Password reset is not available yet.")
                }
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Forgot password?"
                style={styles.forgotBtn}
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={handleSubmit(onSubmit, onInvalid)}
              disabled={isPending}
              accessibilityRole="button"
              accessibilityLabel="Sign in"
              style={({ pressed }) => [
                styles.primaryBtn,
                isPending && { opacity: 0.7 },
                pressed && { opacity: 0.9, transform: [{ scale: 0.985 }] },
              ]}
            >
              {isPending ? (
                <ActivityIndicator color={AUTH_COLORS.white} />
              ) : (
                <View style={styles.primaryRow}>
                  <Text style={styles.primaryText}>Sign in</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={AUTH_COLORS.white}
                  />
                </View>
              )}
            </Pressable>

            <View style={inputStyles.divider} accessibilityElementsHidden>
              <View style={inputStyles.dividerLine} />
              <Text style={inputStyles.dividerText}>or continue with</Text>
              <View style={inputStyles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <Pressable
                onPress={() => handleSocial("Google")}
                accessibilityRole="button"
                accessibilityLabel="Continue with Google"
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && { opacity: 0.75 },
                ]}
              >
                <GoogleMark size={18} />
                <Text style={styles.socialText}>Google</Text>
              </Pressable>

              <Pressable
                onPress={() => handleSocial("Apple")}
                accessibilityRole="button"
                accessibilityLabel="Continue with Apple"
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && { opacity: 0.75 },
                ]}
              >
                <Ionicons name="logo-apple" size={19} color={AUTH_COLORS.text} />
                <Text style={styles.socialText}>Apple</Text>
              </Pressable>
            </View>
          </Animated.View>

          <View style={styles.spacer} />

          <Pressable
            onPress={() => router.replace("/register")}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.footerBtn,
              pressed && { opacity: 0.65 },
            ]}
          >
            <Text style={styles.footerPrompt}>
              {"Don\u2019t have an account? "}
              <Text style={styles.footerAction}>Create account</Text>
            </Text>
          </Pressable>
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
  content: {
    flexGrow: 1,
    paddingHorizontal: 26,
  },
  header: {
    marginTop: 28,
    marginBottom: 28,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 40,
    lineHeight: 45,
    letterSpacing: -1.3,
    color: AUTH_COLORS.text,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 16,
    lineHeight: 22,
    color: AUTH_COLORS.textSecondary,
    marginTop: 10,
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: AUTH_COLORS.dangerBg,
    borderColor: AUTH_COLORS.danger,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  errorText: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: AUTH_COLORS.danger,
  },
  forgotRow: {
    alignItems: "flex-end",
    marginTop: -4,
    marginBottom: 20,
  },
  forgotBtn: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  forgotText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    color: AUTH_COLORS.deepViolet,
  },
  primaryBtn: {
    minHeight: 56,
    borderRadius: 9999,
    backgroundColor: AUTH_COLORS.text,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    lineHeight: 20,
    color: AUTH_COLORS.white,
  },
  socialRow: {
    flexDirection: "row",
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    minHeight: 50,
    borderRadius: 9999,
    backgroundColor: AUTH_COLORS.white,
    borderWidth: 1,
    borderColor: AUTH_COLORS.socialBorder,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  socialText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    color: AUTH_COLORS.text,
  },
  spacer: {
    flexGrow: 1,
    minHeight: 20,
  },
  footerBtn: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  footerPrompt: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
    color: AUTH_COLORS.textSecondary,
  },
  footerAction: {
    fontFamily: FONTS.bodySemiBold,
    color: AUTH_COLORS.violet,
  },
});
