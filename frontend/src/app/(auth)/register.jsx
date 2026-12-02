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
import { GoogleMark, VioletCornerRibbon } from "@/components/auth/AuthSvg";
import FormInput from "@/components/auth/FormInput";
import { getApiErrorMessage, useRegister } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/useAuthStore";
import useUserStore from "@/store/useStore";
import { FONTS } from "@/theme";
import { AUTH_COLORS, inputStyles } from "@/theme/inputStyles";
import { schema } from "@/utils/ValidationZod";

const ROLES = [
  { key: "brand", label: "Brand", icon: "briefcase-outline" },
  { key: "creator", label: "Creator", icon: "sparkles-outline" },
];

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();

  const phoneRef = useRef(null);
  const cityRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [serverError, setServerError] = useState("");
  const { mutateAsync: registerUser, isPending } = useRegister();
  const setOnboardingComplete = useAuthStore((s) => s.setOnboardingComplete);
  const { role, showPassword, setRole, setShowPassword } = useUserStore();

  // 1. setup RHF + zod schema
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      city: "",
      email: "",
      password: "",
    },
  });

  const activeRole = role === "creator" ? "creator" : "brand";

  // 2. run only when zod validation passes
  const onSubmit = async (formData) => {
    if (isPending) return;
    setServerError("");

    try {
      const trimmedName = formData.fullName.trim();
      await registerUser({
        fullName: trimmedName,
        phoneNumber: formData.phone.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: activeRole.toUpperCase(),
        ...(activeRole === "brand" ? { companyName: trimmedName } : {}),
      });

      setOnboardingComplete();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.replace("/");
    } catch (err) {
      setServerError(
        getApiErrorMessage(err, "Could not create account. Please try again."),
      );
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
  };

  // runs when zod validation fail
  const onInvalid = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  };

  const handleSocial = (provider) => {
    Haptics.selectionAsync().catch(() => {});
    Alert.alert("Coming soon", `Sign up with ${provider} is not available yet.`);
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
          <Animated.View
            entering={reduced ? undefined : FadeInDown.duration(360)}
            style={styles.header}
          >
            <Text style={styles.title} accessibilityRole="header">
              {"Create Your\nAccount"}
            </Text>
            <Text style={styles.subtitle}>
              {activeRole === "brand"
                ? "Find and collaborate with vetted creators"
                : "Join a growing community of brands and creators"}
            </Text>
          </Animated.View>

          <Animated.View
            entering={reduced ? undefined : FadeInDown.delay(70).duration(380)}
          >
            {/* role selector (brand / creator) */}
            <View style={styles.roleRow} accessibilityRole="radiogroup">
              {ROLES.map((item) => {
                const selected = activeRole === item.key;
                return (
                  <Pressable
                    key={item.key}
                    onPress={() => {
                      if (selected) return;
                      Haptics.selectionAsync().catch(() => {});
                      setRole(item.key);
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    style={({ pressed }) => [
                      styles.rolePill,
                      selected ? styles.rolePillActive : styles.rolePillIdle,
                      pressed && { opacity: 0.85 },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={18}
                      color={selected ? AUTH_COLORS.deepViolet : AUTH_COLORS.icon}
                    />
                    <Text
                      style={[
                        styles.roleText,
                        {
                          color: selected
                            ? AUTH_COLORS.deepViolet
                            : AUTH_COLORS.text,
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {serverError ? (
              <View style={styles.errorBanner} accessibilityRole="alert">
                <Ionicons name="alert-circle" size={18} color={AUTH_COLORS.danger} />
                <Text style={styles.errorText}>{serverError}</Text>
              </View>
            ) : null}

            {/* 3. every field wrapped in controller */}
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  iconName={
                    activeRole === "brand" ? "business-outline" : "person-outline"
                  }
                  placeholder={
                    activeRole === "brand" ? "Business name" : "Full name"
                  }
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.fullName?.message}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => phoneRef.current?.focus()}
                  blurOnSubmit={false}
                />
              )}
            />

            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  inputRef={phoneRef}
                  iconName="call-outline"
                  placeholder="Phone number"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.phone?.message}
                  keyboardType="phone-pad"
                  returnKeyType="next"
                  onSubmitEditing={() => cityRef.current?.focus()}
                  blurOnSubmit={false}
                />
              )}
            />

            <Controller
              control={control}
              name="city"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  inputRef={cityRef}
                  iconName="location-outline"
                  placeholder="City"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.city?.message}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  blurOnSubmit={false}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  inputRef={emailRef}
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

            {/* 4. Submit triggers handleSubmit(onSubmit, onInvalid) */}
            <Pressable
              onPress={handleSubmit(onSubmit, onInvalid)}
              disabled={isPending}
              accessibilityRole="button"
              accessibilityLabel="Create account"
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
                  <Text style={styles.primaryText}>Create account</Text>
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
            onPress={() => router.replace("/login")}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.footerBtn,
              pressed && { opacity: 0.65 },
            ]}
          >
            <Text style={styles.footerPrompt}>
              Already have an account?{" "}
              <Text style={styles.footerAction}>Sign in</Text>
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
    marginTop: 22,
    marginBottom: 24,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 38,
    lineHeight: 43,
    letterSpacing: -1.2,
    color: AUTH_COLORS.text,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
    color: AUTH_COLORS.textSecondary,
    marginTop: 10,
  },
  roleRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  rolePill: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  rolePillIdle: {
    backgroundColor: AUTH_COLORS.white,
    borderColor: AUTH_COLORS.border,
  },
  rolePillActive: {
    backgroundColor: AUTH_COLORS.lightLavender,
    borderColor: AUTH_COLORS.violet,
  },
  roleText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 14,
    lineHeight: 18,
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
  primaryBtn: {
    minHeight: 56,
    borderRadius: 9999,
    backgroundColor: AUTH_COLORS.text,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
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
    minHeight: 18,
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
