import { useCallback, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import * as Haptics from "expo-haptics";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Logo from "@/components/brand/Logo";
import Wordmark from "@/components/brand/Wordmark";
import { COLORS, MOTION, SPACING } from "@/theme";

const SPLASH_COLORS = COLORS.dark;
const EASE_IN_OUT = Easing.bezier(...MOTION.easeInOut);

// Concept C (Stroke Draw) timeline in ms (~2.0s total)
const STROKE_DURATION = 700;
const DOT_DELAY = 700;
const DOT_LAND_HAPTIC_MS = 880;
const WORDMARK_DELAY = 900;
const WORDMARK_DURATION = 400;
const WORDMARK_OFFSET_Y = 6;
const FADE_OUT_DELAY = 1600;
const FADE_OUT_DURATION = 350;

// Reduced-motion timeline in ms (800ms total)
const REDUCED_FADE_IN_DURATION = 180;
const REDUCED_FADE_OUT_DELAY = 620;
const REDUCED_FADE_OUT_DURATION = 180;

const DOT_SPRING = {
  mass: 0.8,
  damping: 12,
  stiffness: 180,
};

function triggerLandingHaptic() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

/**
 * Editorial Obsidian normal-launch splash screen (Concept C: Stroke Draw).
 * Waits until `ready` (fonts loaded) before starting the draw, respects reduced
 * motion, and calls `onDone` once the exit fade finishes.
 */
export default function SplashScreen({ ready = true, onDone }) {
  const reducedMotion = useReducedMotion();
  const hasStartedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const strokeProgress = useSharedValue(reducedMotion ? 1 : 0);
  const dotScale = useSharedValue(reducedMotion ? 1 : 0);
  const wordmarkOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const wordmarkY = useSharedValue(reducedMotion ? 0 : WORDMARK_OFFSET_Y);
  const contentOpacity = useSharedValue(reducedMotion ? 0 : 1);
  const containerOpacity = useSharedValue(1);

  const notifyDone = useCallback(() => {
    if (onDoneRef.current) {
      onDoneRef.current();
    }
  }, []);

  useEffect(() => {
    if (!ready || hasStartedRef.current) return;
    hasStartedRef.current = true;

    if (reducedMotion) {
      strokeProgress.value = 1;
      dotScale.value = 1;
      wordmarkOpacity.value = 1;
      wordmarkY.value = 0;

      contentOpacity.value = withTiming(1, {
        duration: REDUCED_FADE_IN_DURATION,
        easing: EASE_IN_OUT,
      });

      containerOpacity.value = withDelay(
        REDUCED_FADE_OUT_DELAY,
        withTiming(
          0,
          { duration: REDUCED_FADE_OUT_DURATION, easing: EASE_IN_OUT },
          (finished) => {
            if (finished) runOnJS(notifyDone)();
          },
        ),
      );
      return;
    }

    // 1. Draw open "C" ring (0 -> 700ms)
    strokeProgress.value = withTiming(1, {
      duration: STROKE_DURATION,
      easing: EASE_IN_OUT,
    });

    // 2. Coral dot spring pop (700ms) + light haptic on landing
    dotScale.value = withDelay(DOT_DELAY, withSpring(1, DOT_SPRING));
    const hapticTimer = setTimeout(triggerLandingHaptic, DOT_LAND_HAPTIC_MS);

    // 3. Wordmark fade + subtle rise (900 -> 1300ms)
    wordmarkOpacity.value = withDelay(
      WORDMARK_DELAY,
      withTiming(1, { duration: WORDMARK_DURATION, easing: EASE_IN_OUT }),
    );
    wordmarkY.value = withDelay(
      WORDMARK_DELAY,
      withTiming(0, { duration: WORDMARK_DURATION, easing: EASE_IN_OUT }),
    );

    // 4. Hold 300ms then fade out together (1600 -> 1950ms) -> onDone
    containerOpacity.value = withDelay(
      FADE_OUT_DELAY,
      withTiming(
        0,
        { duration: FADE_OUT_DURATION, easing: EASE_IN_OUT },
        (finished) => {
          if (finished) runOnJS(notifyDone)();
        },
      ),
    );

    return () => {
      clearTimeout(hapticTimer);
    };
  }, [
    containerOpacity,
    contentOpacity,
    dotScale,
    notifyDone,
    ready,
    reducedMotion,
    strokeProgress,
    wordmarkOpacity,
    wordmarkY,
  ]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
    transform: [{ translateY: wordmarkY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: SPLASH_COLORS.background },
        containerStyle,
      ]}
    >
      <Animated.View style={[styles.center, contentStyle]}>
        <View style={styles.lockup}>
          <Logo
            size={88}
            ringColor={SPLASH_COLORS.text}
            dotColor={SPLASH_COLORS.accent}
            strokeProgress={strokeProgress}
            dotScale={dotScale}
          />
          <Animated.View style={wordmarkStyle}>
            <Wordmark
              color={SPLASH_COLORS.text}
              accentColor={SPLASH_COLORS.accent}
            />
          </Animated.View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  lockup: {
    alignItems: "center",
    gap: SPACING.md,
  },
});
