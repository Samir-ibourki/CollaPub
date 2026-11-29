import { Platform, Pressable } from "react-native";
import { useTheme } from "@/theme";
import { Text } from "./Text";

/**
 * Selectable filter or tag chip with high-contrast borderInput active outline,
 * accessible selected state, and >= 44pt/48dp touch target compliance.
 */
export function Chip({
  label,
  selected = false,
  disabled = false,
  onPress,
  icon,
  style,
}) {
  const { colors, radius, spacing, touchTarget } = useTheme();
  const minHeight =
    Platform.OS === "android" ? touchTarget.androidMin : touchTarget.min;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || !onPress}
      accessibilityRole={onPress ? "button" : "text"}
      accessibilityLabel={label}
      accessibilityState={onPress ? { selected, disabled } : undefined}
      style={({ pressed }) => [
        {
          minHeight,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.xs + 2,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          borderRadius: radius.pill,
          backgroundColor: selected
            ? colors.primary
            : pressed
              ? colors.surfacePressed
              : colors.surface,
          borderWidth: selected ? 1.5 : 1,
          borderColor: selected ? colors.borderInput : colors.border,
          opacity: disabled ? 0.42 : 1,
        },
        style,
      ]}
    >
      {icon}
      <Text
        variant="badge"
        color={selected ? colors.onPrimary : colors.text}
        style={{ fontSize: 13 }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
