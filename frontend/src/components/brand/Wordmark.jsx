import { Text } from "react-native";
import { COLORS, FONTS } from "@/theme";

/**
 * CollaPub wordmark in Outfit.
 * Replace this file with the real wordmark when ready.
 *
 * @param {string} color       – "Colla" text color (default dark text)
 * @param {string} accentColor – "Pub" accent color (default dark accent)
 * @param {object} style       – additional style overrides
 */
export default function Wordmark({
  color = COLORS.dark.text,
  accentColor = COLORS.dark.accent,
  style,
}) {
  return (
    <Text
      style={[
        {
          fontFamily: FONTS.display,
          fontSize: 30,
          lineHeight: 38,
          letterSpacing: -0.8,
          color,
          textAlign: "center",
        },
        style,
      ]}
      accessible
      accessibilityLabel="CollaPub"
    >
      Colla
      <Text style={{ fontFamily: FONTS.headingBold, color: accentColor }}>
        Pub
      </Text>
    </Text>
  );
}
