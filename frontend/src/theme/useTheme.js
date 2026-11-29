import { useColorScheme } from "react-native";
import {
  COLORS,
  FONTS,
  ICON_SIZES,
  MOTION,
  RADIUS,
  SHADOWS,
  SPACING,
  STATUS_COLORS,
  TOUCH_TARGET,
  TYPOGRAPHY,
} from "./tokens";

/**
 * Returns Editorial Obsidian theme tokens matching the OS color scheme,
 * defaulting to dark mode when colorScheme is null or unspecified.
 */
export function useTheme(forceMode) {
  const systemScheme = useColorScheme();
  const mode = forceMode || (systemScheme === "light" ? "light" : "dark");

  return {
    mode,
    isDark: mode === "dark",
    colors: COLORS[mode],
    statusColors: STATUS_COLORS[mode],
    fonts: FONTS,
    typography: TYPOGRAPHY,
    spacing: SPACING,
    radius: RADIUS,
    iconSizes: ICON_SIZES,
    touchTarget: TOUCH_TARGET,
    shadows: SHADOWS[mode],
    motion: MOTION,
  };
}
