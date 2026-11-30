import { useEffect, useMemo, useState } from "react";
import { Dimensions, useWindowDimensions } from "react-native";
import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { BELOW_CARDS } from "@/utils/data";
import { CARD_RADIUS } from "./CollabCard";

// Easings matched to 60fps frame measurements
const EASE_INOUT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_PHOTO = Easing.bezier(0.5, 0.8, 0.89, 1);

// Center vs side column scroll settings (Unified Camera: sine in-out + quad in-out)
const EASE_CENTER_SCROLL = EASE_INOUT;
const EASE_SIDE_SCROLL = Easing.bezier(0.45, 0, 0.55, 1);

const TEXT_TRAVEL = 90;
const TEXT_BOTTOM_RATIO = 0.11;
const CARD_GAP = 16;

// Timeline (ms from mount / hero photo start = 0)
const PHOTO_DURATION = 720;
const CARD_MORPH_DELAY = 1460;
const CARD_MORPH_DURATION = 1040;
const CENTER_SCROLL_DELAY = 2600;
const CENTER_SCROLL_DURATION = 5100;
const SIDE_SCROLL_DELAY = 2100;
const SIDE_SCROLL_DURATION = 4000;
const ZOOM_OUT_2_DELAY = 3500;
const ZOOM_OUT_2_DURATION = 3850;
const BRAND_DELAY = 6100;
const BRAND_DURATION = 800;
const STEPS_BASE_DELAY = BRAND_DELAY + 420;
const STEP_STAGGER = 260;
const STEP_NODE_SPRING = { mass: 0.75, damping: 14, stiffness: 210 };
const LINE_DRAW_DURATION = 260;
const HALO_DELAY = STEPS_BASE_DELAY + STEP_STAGGER * 2 + 120;
const ACTIONS_DELAY = HALO_DELAY + 220;
const ACTIONS_DURATION = 650;
const ACTIONS_TRAVEL = 18;
const FINAL_SCALE = 0.7;

const morphTiming = (toValue) =>
  withDelay(
    CARD_MORPH_DELAY,
    withTiming(toValue, { duration: CARD_MORPH_DURATION, easing: EASE_INOUT }),
  );

/**
 * Drives the SplashOnboarding collage choreography (hero photo fade -> card morph ->
 * unified 3-column scroll -> zoom-out -> brand reveal) and returns derived grid metrics
 * plus Reanimated styles.
 */
export function useOnboardingAnimation(active) {
  const reduced = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const fullBleedHeight = Math.max(height, Dimensions.get("screen").height);

  const layout = useMemo(() => {
    const cardW = Math.round(width * 0.79);
    const cardH = Math.round(width * 0.78);
    const colGap = Math.round(cardW * 0.14);
    const stepY = cardH + CARD_GAP;
    const stepX = cardW + colGap;
    const targetLeft = Math.round((width - cardW) / 2);
    const targetTop = Math.round((height - cardH) / 2);
    const sideStaggerY = -Math.round(cardH * 0.58);
    const scrollTarget = -BELOW_CARDS.length * stepY;
    // Center card top lands around ~6% from top of screen after 0.5x scale from top
    const finalWorldY = Math.round(height * 0.17 - targetTop * FINAL_SCALE);

    return {
      width,
      height,
      cardW,
      cardH,
      stepX,
      stepY,
      targetLeft,
      targetTop,
      sideStaggerY,
      scrollTarget,
      finalWorldY,
    };
  }, [width, height]);

  const {
    cardW,
    cardH,
    targetLeft,
    targetTop,
    scrollTarget,
    finalWorldY,
  } = layout;

  const imageOpacity = useSharedValue(reduced ? 1 : 0);
  const textOpacity = useSharedValue(reduced ? 1 : 0);
  const textY = useSharedValue(reduced ? 0 : TEXT_TRAVEL);
  const textBottom = useSharedValue(
    reduced ? 22 : Math.round(height * TEXT_BOTTOM_RATIO),
  );

  const cardLeft = useSharedValue(reduced ? targetLeft : 0);
  const cardTop = useSharedValue(reduced ? targetTop : 0);
  const cardWidth = useSharedValue(reduced ? cardW : width);
  const cardHeight = useSharedValue(reduced ? cardH : fullBleedHeight);
  const cardRadius = useSharedValue(reduced ? CARD_RADIUS : 0);

  const neighborsOpacity = useSharedValue(reduced ? 1 : 0);
  const centerScrollY = useSharedValue(reduced ? scrollTarget : 0);
  const sideScrollY = useSharedValue(reduced ? scrollTarget : 0);
  const worldScale = useSharedValue(reduced ? FINAL_SCALE : 1);
  const worldY = useSharedValue(reduced ? finalWorldY : 0);
  const brandOpacity = useSharedValue(reduced ? 1 : 0);
  const taglineOpacity = useSharedValue(reduced ? 1 : 0);

  const step1Progress = useSharedValue(reduced ? 1 : 0);
  const step2Progress = useSharedValue(reduced ? 1 : 0);
  const step3Progress = useSharedValue(reduced ? 1 : 0);
  const line1Progress = useSharedValue(reduced ? 1 : 0);
  const line2Progress = useSharedValue(reduced ? 1 : 0);
  const haloProgress = useSharedValue(0);

  const actionsOpacity = useSharedValue(reduced ? 1 : 0);
  const actionsY = useSharedValue(reduced ? 0 : ACTIONS_TRAVEL);

  const [actionsEnabled, setActionsEnabled] = useState(Boolean(reduced));

  useEffect(() => {
    if (!active) return;

    if (reduced) {
      imageOpacity.value = 1;
      textOpacity.value = 1;
      textY.value = 0;
      textBottom.value = 22;
      cardLeft.value = targetLeft;
      cardTop.value = targetTop;
      cardWidth.value = cardW;
      cardHeight.value = cardH;
      cardRadius.value = CARD_RADIUS;
      neighborsOpacity.value = 1;
      centerScrollY.value = scrollTarget;
      sideScrollY.value = scrollTarget;
      worldScale.value = FINAL_SCALE;
      worldY.value = finalWorldY;
      brandOpacity.value = 1;
      taglineOpacity.value = 1;
      step1Progress.value = 1;
      step2Progress.value = 1;
      step3Progress.value = 1;
      line1Progress.value = 1;
      line2Progress.value = 1;
      haloProgress.value = 0;
      actionsOpacity.value = 1;
      actionsY.value = 0;
      setActionsEnabled(true);
      return;
    }

    // 1. Hero photo fade-in (720ms ease-out) + text rise
    imageOpacity.value = withTiming(1, {
      duration: PHOTO_DURATION,
      easing: EASE_PHOTO,
    });
    textY.value = withTiming(0, { duration: PHOTO_DURATION, easing: EASE_INOUT });

    // 2. Hero text
    textOpacity.value = withSequence(
      withTiming(1, { duration: PHOTO_DURATION, easing: EASE_INOUT }),
      withDelay(
        CARD_MORPH_DELAY - PHOTO_DURATION,
        withTiming(0.3, { duration: 350, easing: EASE_INOUT }),
      ),
      withDelay(150, withTiming(1, { duration: 400, easing: EASE_INOUT })),
    );
    textBottom.value = morphTiming(22);

    // 3. Hero -> card morph (delay 1460, duration 1040, sine in-out)
    cardLeft.value = morphTiming(targetLeft);
    cardTop.value = morphTiming(targetTop);
    cardWidth.value = morphTiming(cardW);
    cardHeight.value = morphTiming(cardH);
    cardRadius.value = morphTiming(CARD_RADIUS);
    neighborsOpacity.value = withDelay(
      CARD_MORPH_DELAY + 150,
      withTiming(1, { duration: 600, easing: EASE_INOUT }),
    );

    // 4. Vertical scroll: independent curves for center vs side columns
    centerScrollY.value = withDelay(
      CENTER_SCROLL_DELAY,
      withTiming(scrollTarget, {
        duration: CENTER_SCROLL_DURATION,
        easing: EASE_CENTER_SCROLL,
      }),
    );
    sideScrollY.value = withDelay(
      SIDE_SCROLL_DELAY,
      withTiming(scrollTarget, {
        duration: SIDE_SCROLL_DURATION,
        easing: EASE_SIDE_SCROLL,
      }),
    );

    // 5. Zoom-out 2: entire grid scales 1 -> 0.5 toward top (delay 4500, duration 3850)
    worldScale.value = withDelay(
      ZOOM_OUT_2_DELAY,
      withTiming(FINAL_SCALE, {
        duration: ZOOM_OUT_2_DURATION,
        easing: EASE_INOUT,
      }),
    );
    worldY.value = withDelay(
      ZOOM_OUT_2_DELAY,
      withTiming(finalWorldY, {
        duration: ZOOM_OUT_2_DURATION,
        easing: EASE_INOUT,
      }),
    );

    // 6. Brand + tagline fade-in (delay 7400, duration 900, tagline +200ms)
    brandOpacity.value = withDelay(
      BRAND_DELAY,
      withTiming(1, { duration: BRAND_DURATION, easing: EASE_INOUT }),
    );
    taglineOpacity.value = withDelay(
      BRAND_DELAY + 200,
      withTiming(1, { duration: BRAND_DURATION, easing: EASE_INOUT }),
    );

    // 7. 3-Step editorial flow (Discover -> line -> Compare -> line -> Collaborate + halo)
    step1Progress.value = withDelay(
      STEPS_BASE_DELAY,
      withSpring(1, STEP_NODE_SPRING),
    );
    line1Progress.value = withDelay(
      STEPS_BASE_DELAY + 130,
      withTiming(1, { duration: LINE_DRAW_DURATION, easing: EASE_INOUT }),
    );
    step2Progress.value = withDelay(
      STEPS_BASE_DELAY + STEP_STAGGER,
      withSpring(1, STEP_NODE_SPRING),
    );
    line2Progress.value = withDelay(
      STEPS_BASE_DELAY + STEP_STAGGER + 130,
      withTiming(1, { duration: LINE_DRAW_DURATION, easing: EASE_INOUT }),
    );
    step3Progress.value = withDelay(
      STEPS_BASE_DELAY + STEP_STAGGER * 2,
      withSpring(1, STEP_NODE_SPRING),
    );
    haloProgress.value = withDelay(
      HALO_DELAY,
      withTiming(1, { duration: 750, easing: EASE_INOUT }),
    );

    // 8. Option 1 bottom CTA stack
    actionsOpacity.value = withDelay(
      ACTIONS_DELAY,
      withTiming(1, { duration: ACTIONS_DURATION, easing: EASE_INOUT }),
    );
    actionsY.value = withDelay(
      ACTIONS_DELAY,
      withTiming(0, { duration: ACTIONS_DURATION, easing: EASE_INOUT }),
    );

    const actionsOnTimer = setTimeout(() => {
      setActionsEnabled(true);
    }, ACTIONS_DELAY);

    return () => {
      clearTimeout(actionsOnTimer);
    };
  }, [
    actionsOpacity,
    actionsY,
    active,
    brandOpacity,
    cardH,
    cardHeight,
    cardLeft,
    cardRadius,
    cardTop,
    cardW,
    cardWidth,
    centerScrollY,
    finalWorldY,
    haloProgress,
    imageOpacity,
    line1Progress,
    line2Progress,
    neighborsOpacity,
    reduced,
    scrollTarget,
    sideScrollY,
    step1Progress,
    step2Progress,
    step3Progress,
    taglineOpacity,
    targetLeft,
    targetTop,
    textBottom,
    textOpacity,
    textY,
    worldScale,
    worldY,
  ]);

  const worldStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: worldY.value }, { scale: worldScale.value }],
  }));

  const centerColumnStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: centerScrollY.value }],
  }));

  const sideColumnStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sideScrollY.value }],
  }));

  const neighborsStyle = useAnimatedStyle(() => ({
    opacity: neighborsOpacity.value,
  }));

  const cardWrapStyle = useAnimatedStyle(() => ({
    left: cardLeft.value,
    top: cardTop.value,
    width: cardWidth.value,
    height: cardHeight.value,
    borderRadius: cardRadius.value,
  }));

  const cardInnerStyle = useAnimatedStyle(() => ({
    borderRadius: cardRadius.value,
  }));

  const imageStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const gradientStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    bottom: textBottom.value,
    transform: [{ translateY: textY.value }],
  }));

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brandOpacity.value,
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const actionsStyle = useAnimatedStyle(() => ({
    opacity: actionsOpacity.value,
    transform: [{ translateY: actionsY.value }],
  }));

  const step1Style = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, step1Progress.value * 1.4)),
    transform: [
      { translateY: (1 - step1Progress.value) * 12 },
      { scale: 0.78 + step1Progress.value * 0.22 },
    ],
  }));

  const step2Style = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, step2Progress.value * 1.4)),
    transform: [
      { translateY: (1 - step2Progress.value) * 12 },
      { scale: 0.78 + step2Progress.value * 0.22 },
    ],
  }));

  const step3Style = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, step3Progress.value * 1.4)),
    transform: [
      { translateY: (1 - step3Progress.value) * 12 },
      { scale: 0.78 + step3Progress.value * 0.22 },
    ],
  }));

  const line1Style = useAnimatedStyle(() => ({
    transform: [{ scaleX: line1Progress.value }],
  }));

  const line2Style = useAnimatedStyle(() => ({
    transform: [{ scaleX: line2Progress.value }],
  }));

  const track1Style = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, step1Progress.value)),
  }));

  const track2Style = useAnimatedStyle(() => ({
    opacity: Math.max(0, Math.min(1, step2Progress.value)),
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: haloProgress.value === 0 ? 0 : (1 - haloProgress.value) * 0.55,
    transform: [{ scale: 1 + haloProgress.value * 0.52 }],
  }));

  return {
    layout,
    actionsEnabled,
    styles: {
      worldStyle,
      centerColumnStyle,
      sideColumnStyle,
      neighborsStyle,
      cardWrapStyle,
      cardInnerStyle,
      imageStyle,
      gradientStyle,
      textStyle,
      brandStyle,
      taglineStyle,
      actionsStyle,
      stepStyles: [step1Style, step2Style, step3Style],
      lineStyles: [line1Style, line2Style],
      trackStyles: [track1Style, track2Style],
      haloStyle,
    },
  };
}
