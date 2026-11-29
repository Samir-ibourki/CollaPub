import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Animated from "react-native-reanimated";
import CollabCard, {
  CARD_GRADIENT_COLORS,
  CARD_RADIUS,
  collabCardStyles,
} from "@/components/onboarding/CollabCard";
import { useOnboardingAnimation } from "@/components/onboarding/useOnboardingAnimation";
import { COLORS, FONTS, PALETTE } from "@/theme";
import { BELOW_CARDS, IMG, SIDE_ROWS, TOP_CARD } from "@/utils/data";

const INTRO_COLORS = COLORS.light;

export default function SplashOnboarding({
  active = true,
  source = IMG.c1,
  eyebrow = "Creator x Brands",
  title = "Let's Collab",
}) {
  const { layout, styles: anim } = useOnboardingAnimation(active);
  const {
    height,
    cardW,
    cardH,
    stepX,
    stepY,
    targetLeft,
    targetTop,
    sideStaggerY,
  } = layout;

  const { centerCards, sideCards } = useMemo(() => {
    const center = [
      { item: TOP_CARD, left: targetLeft, top: targetTop - stepY },
      ...BELOW_CARDS.map((item, index) => ({
        item,
        left: targetLeft,
        top: targetTop + (index + 1) * stepY,
      })),
    ];

    const sides = [];
    for (const row of SIDE_ROWS) {
      const topPos = targetTop + row.offset * stepY + sideStaggerY;
      sides.push(
        { item: row.left, left: targetLeft - stepX, top: topPos },
        { item: row.right, left: targetLeft + stepX, top: topPos },
      );
    }

    return { centerCards: center, sideCards: sides };
  }, [sideStaggerY, stepX, stepY, targetLeft, targetTop]);

  const renderCards = (cards) =>
    cards.map(({ item, left, top }) => (
      <CollabCard
        key={item.id}
        item={item}
        style={[
          {
            left,
            top,
            width: cardW,
            height: cardH,
            borderRadius: CARD_RADIUS,
          },
          anim.neighborsStyle,
        ]}
      />
    ));

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { transformOrigin: "top" },
          anim.worldStyle,
        ]}
      >
        {/* Side columns (left + right) with their own scroll curve */}
        <Animated.View style={[StyleSheet.absoluteFill, anim.sideColumnStyle]}>
          {renderCards(sideCards)}
        </Animated.View>

        {/* Center column (top, hero, below cards) with its own scroll curve */}
        <Animated.View
          style={[StyleSheet.absoluteFill, anim.centerColumnStyle]}
        >
          {renderCards(centerCards)}

          {/* Hero card (starts full-screen, morphs into center card) */}
          <Animated.View style={[collabCardStyles.cardShadow, anim.cardWrapStyle]}>
            <Animated.View
              style={[collabCardStyles.cardInner, anim.cardInnerStyle]}
            >
              <Animated.View style={[StyleSheet.absoluteFill, anim.imageStyle]}>
                <Image
                  source={source}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                />
              </Animated.View>

              <Animated.View
                pointerEvents="none"
                style={[collabCardStyles.gradientWrap, anim.gradientStyle]}
              >
                <LinearGradient
                  colors={CARD_GRADIENT_COLORS}
                  locations={[0, 0.5, 1]}
                  style={StyleSheet.absoluteFill}
                />
              </Animated.View>

              <Animated.View
                pointerEvents="none"
                style={[collabCardStyles.textWrap, anim.textStyle]}
                accessible
                accessibilityLabel={`${eyebrow}. ${title}`}
              >
                <Animated.Text style={collabCardStyles.eyebrow}>
                  {eyebrow}
                </Animated.Text>
                <Animated.Text style={styles.heroTitle}>{title}</Animated.Text>
              </Animated.View>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </Animated.View>

      {/* Final clean white screen wordmark + tagline */}
      <View
        pointerEvents="none"
        style={[styles.brandArea, { top: height * 0.5 }]}
      >
        <Animated.Text style={[styles.brandName, anim.brandStyle]}>
          C O L L A P U B
        </Animated.Text>
        <Animated.Text style={[styles.brandTagline, anim.taglineStyle]}>
          Find the right creators for your brand.
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: INTRO_COLORS.introBackground,
    overflow: "hidden",
  },
  heroTitle: {
    fontFamily: FONTS.display,
    fontSize: 42,
    lineHeight: 46,
    letterSpacing: -1.2,
    color: PALETTE.white,
    textAlign: "center",
  },
  brandArea: {
    position: "absolute",
    left: 32,
    right: 32,
    alignItems: "center",
    gap: 12,
  },
  brandName: {
    fontFamily: FONTS.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 5,
    color: INTRO_COLORS.introText,
    textAlign: "center",
  },
  brandTagline: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
    color: INTRO_COLORS.introTextMuted,
    textAlign: "center",
    maxWidth: 260,
  },
});
