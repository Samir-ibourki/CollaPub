import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Animated from "react-native-reanimated";
import { COLORS, FONTS, PALETTE } from "@/theme";

const INTRO_COLORS = COLORS.light;

export const CARD_RADIUS = 24;
export const CARD_GRADIENT_COLORS = [
  "rgba(0,0,0,0)",
  "rgba(0,0,0,0.35)",
  "rgba(0,0,0,0.82)",
];


export const collabCardStyles = StyleSheet.create({
  cardShadow: {
    position: "absolute",
    shadowColor: INTRO_COLORS.introText,
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  cardInner: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: INTRO_COLORS.introBackground,
  },
  rounded: {
    borderRadius: CARD_RADIUS,
  },
  gradientWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "55%",
  },
  textWrap: {
    position: "absolute",
    left: 20,
    right: 20,
    alignItems: "center",
  },
  cardTextBottom: {
    bottom: 22,
  },
  eyebrow: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 2.5,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 8,
    textTransform: "uppercase",
    textAlign: "center",
  },
  cardTitle: {
    fontFamily: FONTS.display,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.9,
    color: PALETTE.white,
    textAlign: "center",
  },
});


export default function CollabCard({ item, style }) {
  return (
    <Animated.View
      style={[collabCardStyles.cardShadow, style]}
      accessible
      accessibilityLabel={`${item.eyebrow}. ${item.title}`}
    >
      <View style={[collabCardStyles.cardInner, collabCardStyles.rounded]}>
        <Image
          source={item.source}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <LinearGradient
          colors={CARD_GRADIENT_COLORS}
          locations={[0, 0.5, 1]}
          style={collabCardStyles.gradientWrap}
        />
        <View
          style={[collabCardStyles.textWrap, collabCardStyles.cardTextBottom]}
        >
          <Text style={collabCardStyles.eyebrow} numberOfLines={1}>
            {item.eyebrow}
          </Text>
          <Text style={collabCardStyles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}
