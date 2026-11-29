import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/theme";

/** Safe-area screen wrapper backed by Editorial Obsidian background tokens. */
export function Screen({
  children,
  edges = ["top", "bottom"],
  padded = false,
  background,
  style,
}) {
  const { colors, spacing } = useTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[
        {
          flex: 1,
          backgroundColor: background || colors.background,
          paddingHorizontal: padded ? spacing.md : 0,
        },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}
