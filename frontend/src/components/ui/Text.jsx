import { Text as RNText } from "react-native";
import { useTheme } from "@/theme";

/**
 * Accessible themed Text supporting Editorial Obsidian typography variants,
 * semantic color shortcuts, and optional tabular numerals for stats/prices.
 */
export function Text({
  variant = "body",
  color,
  align,
  tabular = false,
  style,
  children,
  ...rest
}) {
  const { colors, typography } = useTheme();
  const variantStyle = typography[variant] || typography.body;

  const colorMap = {
    primary: colors.primary,
    onPrimary: colors.onPrimary,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    accent: colors.accent,
    onAccent: colors.onAccent,
    cobalt: colors.secondary,
    destructive: colors.destructiveText,
  };

  const resolvedColor = colorMap[color] || color || colors.text;

  return (
    <RNText
      style={[
        variantStyle,
        { color: resolvedColor },
        tabular ? { fontVariant: ["tabular-nums"] } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
