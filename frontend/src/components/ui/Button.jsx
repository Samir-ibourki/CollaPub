import { ActivityIndicator, Platform, Pressable } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "@/theme";
import { Text } from "./Text";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const PRESS_EASING = Easing.bezier(0.23, 1, 0.32, 1);

/**
 * Accessible button with primary, accent, secondary, and ghost variants.
 * Enforces >= 44pt iOS / 48dp Android touch targets and non-shifting press feedback.
 */
export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  onPress,
  accessibilityLabel,
  style,
}) {
  const { colors, spacing, radius, touchTarget, motion } = useTheme();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const isDisabled = disabled || loading;
  const minHeight =
    Platform.OS === "android" ? touchTarget.androidMin : touchTarget.min;

  const sizeMap = {
    sm: { minHeight, paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    md: {
      minHeight: Math.max(minHeight, 48),
      paddingVertical: 12,
      paddingHorizontal: spacing.lg,
    },
    lg: {
      minHeight: 54,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
    },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  const variantMap = {
    primary: {
      backgroundColor: colors.primary,
      borderColor: "transparent",
      borderWidth: 0,
      textColor: colors.onPrimary,
      borderRadius: radius.pill,
    },
    accent: {
      backgroundColor: colors.accent,
      borderColor: "transparent",
      borderWidth: 0,
      textColor: colors.onAccent,
      borderRadius: radius.pill,
    },
    secondary: {
      backgroundColor: colors.surface,
      borderColor: colors.borderInput,
      borderWidth: 1.5,
      textColor: colors.text,
      borderRadius: radius.sm,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      textColor: colors.text,
      borderRadius: radius.sm,
    },
  };

  const currentVariant = variantMap[variant] || variantMap.primary;

  const handlePressIn = () => {
    if (isDisabled) return;
    opacity.value = withTiming(0.86, { duration: 100, easing: PRESS_EASING });
    if (!reducedMotion) {
      scale.value = withTiming(0.98, { duration: 100, easing: PRESS_EASING });
    }
  };

  const handlePressOut = () => {
    opacity.value = withTiming(1, {
      duration: motion.fast,
      easing: PRESS_EASING,
    });
    if (!reducedMotion) {
      scale.value = withTiming(1, { duration: motion.fast, easing: PRESS_EASING });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        {
          minHeight: currentSize.minHeight,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
          borderRadius: currentVariant.borderRadius,
          backgroundColor: currentVariant.backgroundColor,
          borderColor: currentVariant.borderColor,
          borderWidth: currentVariant.borderWidth,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: spacing.sm,
          alignSelf: fullWidth ? "stretch" : "auto",
          opacity: isDisabled ? 0.42 : 1,
        },
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={currentVariant.textColor} />
      ) : (
        <Text
          variant="button"
          color={currentVariant.textColor}
          style={size === "sm" ? { fontSize: 14 } : undefined}
        >
          {title}
        </Text>
      )}
    </AnimatedPressable>
  );
}
