import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRightIcon } from "phosphor-react-native/src/icons/ArrowRight";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CollabCard, {
  CARD_GRADIENT_COLORS,
  CARD_RADIUS,
  collabCardStyles,
} from "@/components/onboarding/CollabCard";
import CtaShimmer from "@/components/onboarding/CtaShimmer";
import OnboardingSteps from "@/components/onboarding/OnboardingSteps";
import { useOnboardingAnimation } from "@/components/onboarding/useOnboardingAnimation";
import { COLORS, FONTS, PALETTE, RADIUS, SPACING } from "@/theme";
import { BELOW_CARDS, IMG, SIDE_ROWS, TOP_CARD } from "@/utils/data";

const INTRO_COLORS = COLORS.light;
const PRESS_EASING = Easing.bezier(0.23, 1, 0.32, 1);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function triggerTapHaptic() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export default function SplashOnboarding({
  active = true,
  source = IMG.c1,
  eyebrow = "Creator x Brands",
  title = "Let's Collab",
  onGetStarted,
  onSignIn,
}) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { layout, actionsEnabled, styles: anim } =
    useOnboardingAnimation(active);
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

  const [ctaWidth, setCtaWidth] = useState(340);
  const ctaScale = useSharedValue(1);
  const ctaOpacity = useSharedValue(1);
  const arrowX = useSharedValue(0);

  const ctaPressStyle = useAnimatedStyle(() => ({
    opacity: ctaOpacity.value,
    transform: [{ scale: ctaScale.value }],
  }));

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: arrowX.value }],
  }));

  const handleCtaPressIn = () => {
    ctaOpacity.value = withTiming(0.92, { duration: 90, easing: PRESS_EASING });
    if (!reduced) {
      ctaScale.value = withSpring(0.965, {
        mass: 0.7,
        damping: 14,
        stiffness: 320,
      });
      arrowX.value = withSpring(5, {
        mass: 0.6,
        damping: 13,
        stiffness: 340,
      });
    }
  };

  const handleCtaPressOut = () => {
    ctaOpacity.value = withTiming(1, { duration: 140, easing: PRESS_EASING });
    if (!reduced) {
      ctaScale.value = withSpring(1, {
        mass: 0.7,
        damping: 10,
        stiffness: 260,
      });
      arrowX.value = withSpring(0, {
        mass: 0.7,
        damping: 11,
        stiffness: 280,
      });
    }
  };

  const handleAction = (callback) => {
    triggerTapHaptic();
    if (callback) {
      callback();
    } else if (onGetStarted) {
      onGetStarted();
    }
  };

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
          <Animated.View
            style={[collabCardStyles.cardShadow, anim.cardWrapStyle]}
          >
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

      {/* Subtle top safe-area fade once hero shrinks so cards never collide with status bar icons */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.topSafeFade,
          { height: insets.top + 38 },
          anim.neighborsStyle,
        ]}
      >
        <LinearGradient
          colors={[
            INTRO_COLORS.introBackground,
            INTRO_COLORS.introBackground,
            "rgba(246, 247, 249, 0)",
          ]}
          locations={[0, 0.56, 1]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Brand lockup + 3-step editorial flow centered cleanly between collage and CTA */}
      <View
        pointerEvents="none"
        style={[
          styles.middleStage,
          {
            top: height * 0.41,
            bottom: Math.max(insets.bottom, SPACING.lg) + 122,
          },
        ]}
      >
        <View style={styles.brandArea}>
          <Animated.Text style={[styles.brandName, anim.brandStyle]}>
            C O L L A P U B
          </Animated.Text>
          <Animated.Text style={[styles.brandTagline, anim.taglineStyle]}>
            Find the right creators for your brand.
          </Animated.Text>
        </View>

        <OnboardingSteps
          stepStyles={anim.stepStyles}
          lineStyles={anim.lineStyles}
          trackStyles={anim.trackStyles}
          haloStyle={anim.haloStyle}
        />
      </View>

      {/* Option 1 bottom CTA stack */}
      <Animated.View
        pointerEvents={actionsEnabled ? "auto" : "none"}
        style={[
          styles.actionsArea,
          { paddingBottom: Math.max(insets.bottom, SPACING.lg) + SPACING.xs },
          anim.actionsStyle,
        ]}
      >
        <AnimatedPressable
          onLayout={(event) => setCtaWidth(event.nativeEvent.layout.width)}
          onPress={() => handleAction(onGetStarted)}
          onPressIn={handleCtaPressIn}
          onPressOut={handleCtaPressOut}
          accessibilityRole="button"
          accessibilityLabel="Get Started"
          style={[styles.primaryBtn, ctaPressStyle]}
        >
          <CtaShimmer active={actionsEnabled} width={ctaWidth} />
          <Text style={styles.primaryBtnText}>Get Started</Text>
          <Animated.View style={arrowStyle}>
            <ArrowRightIcon
              size={18}
              weight="bold"
              color={INTRO_COLORS.onPrimary}
            />
          </Animated.View>
        </AnimatedPressable>

        <Pressable
          onPress={() => handleAction(onSignIn)}
          accessibilityRole="button"
          accessibilityLabel="Already have an account? Sign in"
          style={({ pressed }) => [
            styles.signInBtn,
            pressed && { opacity: 0.65 },
          ]}
        >
          <Text style={styles.signInMuted}>
            Already have an account?{" "}
            <Text style={styles.signInAccent}>Sign in</Text>
          </Text>
        </Pressable>
      </Animated.View>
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
  topSafeFade: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  middleStage: {
    position: "absolute",
    left: SPACING.lg,
    right: SPACING.lg,
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  brandArea: {
    paddingHorizontal: SPACING.sm,
    alignItems: "center",
    gap: 10,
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
  actionsArea: {
    position: "absolute",
    left: SPACING.lg,
    right: SPACING.lg,
    bottom: 0,
    gap: SPACING.sm,
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: RADIUS.pill,
    backgroundColor: INTRO_COLORS.primary,
    paddingHorizontal: SPACING.xl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    overflow: "hidden",
  },
  primaryBtnText: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    lineHeight: 20,
    color: INTRO_COLORS.onPrimary,
  },
  signInBtn: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.md,
  },
  signInMuted: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
    color: INTRO_COLORS.textSecondary,
    textAlign: "center",
  },
  signInAccent: {
    fontFamily: FONTS.bodySemiBold,
    color: INTRO_COLORS.text,
  },
});
