import { StyleSheet, Text, View } from "react-native";
import { HandshakeIcon } from "phosphor-react-native/src/icons/Handshake";
import { MagnifyingGlassIcon } from "phosphor-react-native/src/icons/MagnifyingGlass";
import { SlidersHorizontalIcon } from "phosphor-react-native/src/icons/SlidersHorizontal";
import Animated from "react-native-reanimated";
import { COLORS, FONTS, SHADOWS, SPACING } from "@/theme";

const INTRO_COLORS = COLORS.light;
const CIRCLE_SIZE = 44;
const CONNECTOR_MARGIN = CIRCLE_SIZE / 2 + 6;

const STEPS = [
  {
    key: "discover",
    title: "Discover",
    caption: "Vetted profiles",
    Icon: MagnifyingGlassIcon,
    accent: false,
  },
  {
    key: "compare",
    title: "Compare",
    caption: "Stats & rates",
    Icon: SlidersHorizontalIcon,
    accent: false,
  },
  {
    key: "collaborate",
    title: "Collaborate",
    caption: "Direct briefs",
    Icon: HandshakeIcon,
    accent: true,
  },
];

/**
 * Editorial 3-step horizontal flow (Discover -> Compare -> Collaborate)
 * with animated connector lines, staggered icon nodes, and final coral halo.
 */
export default function OnboardingSteps({
  stepStyles,
  lineStyles,
  trackStyles,
  haloStyle,
}) {
  return (
    <View style={styles.root} accessible accessibilityRole="summary">
    
      <Animated.View
        pointerEvents="none"
        style={[styles.connectorTrack, styles.lineOne, trackStyles[0]]}
      >
        <Animated.View
          style={[styles.connectorFill, styles.originLeft, lineStyles[0]]}
        />
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        style={[styles.connectorTrack, styles.lineTwo, trackStyles[1]]}
      >
        <Animated.View
          style={[
            styles.connectorFill,
            styles.connectorAccentFill,
            styles.originLeft,
            lineStyles[1],
          ]}
        />
      </Animated.View>

      {/* Three equal columns keeping circles & copy aligned on every screen width */}
      <View style={styles.row}>
        {STEPS.map(({ key, title, caption, Icon, accent }, index) => (
          <Animated.View
            key={key}
            style={[styles.stepCol, stepStyles[index]]}
          >
            <View style={styles.circleHost}>
              {accent && (
                <Animated.View
                  pointerEvents="none"
                  style={[styles.accentHalo, haloStyle]}
                />
              )}
              <View
                style={[
                  styles.circle,
                  accent ? styles.circleAccent : styles.circleDefault,
                ]}
              >
                <Icon
                  size={20}
                  weight={accent ? "bold" : "regular"}
                  color={
                    accent ? INTRO_COLORS.onAccent : INTRO_COLORS.introText
                  }
                />
              </View>
            </View>

            <Text style={styles.stepTitle} numberOfLines={1}>
              {title}
            </Text>
            <Text style={styles.stepCaption} numberOfLines={1}>
              {caption}
            </Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: "100%",
    position: "relative",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  stepCol: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: SPACING.xs,
  },
  circleHost: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm + 2,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  circleDefault: {
    backgroundColor: INTRO_COLORS.surface,
    borderWidth: 1,
    borderColor: INTRO_COLORS.borderStrong,
    ...SHADOWS.light.sm,
  },
  circleAccent: {
    backgroundColor: INTRO_COLORS.accent,
    borderWidth: 1,
    borderColor: INTRO_COLORS.accent,
    ...SHADOWS.light.md,
  },
  accentHalo: {
    position: "absolute",
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 1.5,
    borderColor: INTRO_COLORS.accent,
  },
  connectorTrack: {
    position: "absolute",
    top: CIRCLE_SIZE / 2 - 1,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: INTRO_COLORS.border,
    overflow: "hidden",
  },
  lineOne: {
    left: "16.666%",
    right: "50%",
    marginLeft: CONNECTOR_MARGIN,
    marginRight: CONNECTOR_MARGIN,
  },
  lineTwo: {
    left: "50%",
    right: "16.666%",
    marginLeft: CONNECTOR_MARGIN,
    marginRight: CONNECTOR_MARGIN,
  },
  connectorFill: {
    flex: 1,
    backgroundColor: INTRO_COLORS.introText,
  },
  connectorAccentFill: {
    backgroundColor: INTRO_COLORS.accent,
  },
  originLeft: {
    transformOrigin: "left",
  },
  stepTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.1,
    color: INTRO_COLORS.introText,
    textAlign: "center",
  },
  stepCaption: {
    fontFamily: FONTS.body,
    fontSize: 11,
    lineHeight: 15,
    color: INTRO_COLORS.introTextMuted,
    textAlign: "center",
    marginTop: 2,
  },
});
