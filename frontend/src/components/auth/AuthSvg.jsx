import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { FONTS } from "@/theme";
import { AUTH_COLORS } from "@/theme/inputStyles";

export function VioletCornerRibbon() {
  return (
    <View style={styles.ribbonWrap} pointerEvents="none" accessibilityElementsHidden>
      <Svg width={190} height={220} viewBox="0 0 190 220" fill="none">
        <Defs>
          <LinearGradient id="ribbonMain" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#8547F5" />
            <Stop offset="0.52" stopColor="#B892FF" />
            <Stop offset="1" stopColor="#EFE8FF" />
          </LinearGradient>
          <LinearGradient id="ribbonFold" x1="0.1" y1="0" x2="0.9" y2="1">
            <Stop offset="0" stopColor="#6736D8" />
            <Stop offset="0.65" stopColor="#8547F5" />
            <Stop offset="1" stopColor="#C9A9FF" />
          </LinearGradient>
        </Defs>
        <Path
          d="M116 96 C108 134, 146 168, 190 196 L190 88 C154 78, 124 80, 116 96 Z"
          fill="url(#ribbonFold)"
          opacity={0.92}
        />
        <Path
          d="M52 -16 C36 28, 56 88, 108 110 C142 124, 174 114, 190 96 L190 -16 Z"
          fill="url(#ribbonMain)"
          opacity={0.95}
        />
      </Svg>
    </View>
  );
}


export function GoogleMark({ size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <Path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <Path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
      />
      <Path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </Svg>
  );
}

export function CollaPubInlineBrand() {
  return (
    <View style={styles.brandRow}>
      <Svg width={36} height={24} viewBox="0 0 42 28" fill="none">
        <Circle
          cx={14}
          cy={14}
          r={9.5}
          stroke={AUTH_COLORS.text}
          strokeWidth={2.8}
        />
        <Circle
          cx={28}
          cy={14}
          r={9.5}
          stroke={AUTH_COLORS.text}
          strokeWidth={2.8}
        />
        <Path
          d="M19.5 8.5 C21 11.2, 21 16.8, 19.5 19.5"
          stroke={AUTH_COLORS.text}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <Path
          d="M22.5 8.5 C21 11.2, 21 16.8, 22.5 19.5"
          stroke={AUTH_COLORS.text}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      </Svg>
      <Text style={styles.brandText}>CollaPub</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ribbonWrap: {
    position: "absolute",
    top: 0,
    right: 0,
    zIndex: 0,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  brandText: {
    fontFamily: FONTS.headingBold,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.4,
    color: AUTH_COLORS.text,
  },
});
