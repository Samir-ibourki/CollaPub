import { useCallback, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, {
  Circle,
  Defs,
  Path,
  RadialGradient,
  Stop,
} from "react-native-svg";
import * as Haptics from "expo-haptics";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Wordmark from "@/components/brand/Wordmark";
import { COLORS, MOTION, SPACING } from "@/theme";

const SPLASH_COLORS = COLORS.dark;
const EASE_OUT = Easing.bezier(...MOTION.easeOut);
const EASE_IN_OUT = Easing.bezier(...MOTION.easeInOut);

// Geometry
const R = 34;
const STROKE = 5.5;
const D = 18.5;
const W = 120;
const H = 84;
const CX = W / 2;
const CY = H / 2;
const LENS_H = Math.sqrt(R * R - D * D);
const LENS_PATH = `M ${CX} ${CY - LENS_H} A ${R} ${R} 0 0 1 ${CX} ${CY + LENS_H} A ${R} ${R} 0 0 1 ${CX} ${CY - LENS_H} Z`;
const GLOW = 320;
const RING_TRAVEL = 110;

// Timeline
const RINGS_DELAY = 80;
const LENS_DELAY = 580;
const PARTICLES_DELAY = 620;
const HAPTIC_DELAY = 640;
const WORDMARK_DELAY = 880;
const FADE_OUT_DELAY = 1850;
const FADE_OUT_DURATION = 340;

const REDUCED_FADE_IN = 160;
const REDUCED_FADE_OUT_DELAY = 580;
const REDUCED_FADE_OUT = 160;

const SPRING_RING = { mass: 0.85, damping: 13, stiffness: 145 };
const SPRING_LENS = { mass: 0.65, damping: 11, stiffness: 210 };
const SPRING_SETTLE = { mass: 0.8, damping: 14, stiffness: 160 };

function triggerLandingHaptic() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}

function Ring({ cx, color }) {
  return (
    <Svg width={W} height={H}>
      <Circle
        cx={cx}
        cy={CY}
        r={R}
        stroke={color}
        strokeWidth={STROKE}
        fill="none"
      />
    </Svg>
  );
}

// Simple particle
function Particle({ index, progress }) {
  const angle = (index / 8) * Math.PI * 2;
  const distance = 42 + (index % 3) * 12;

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const x = Math.cos(angle) * distance * p;
    const y = Math.sin(angle) * distance * p;
    const opacity = p < 0.3 ? p * 3 : 1 - (p - 0.3) * 1.4;
    const scale = 0.4 + p * 0.9;

    return {
      opacity: Math.max(0, opacity),
      transform: [
        { translateX: x },
        { translateY: y },
        { scale },
      ],
    };
  });

  return (
    <Animated.View style={[styles.particle, style]}>
      <View
        style={[
          styles.particleDot,
          { backgroundColor: SPLASH_COLORS.accent },
        ]}
      />
    </Animated.View>
  );
}

export default function SplashScreen({ ready = true, onDone }) {
  const reducedMotion = useReducedMotion();
  const hasStartedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  // Rings
  const leftX = useSharedValue(reducedMotion ? 0 : -RING_TRAVEL);
  const rightX = useSharedValue(reducedMotion ? 0 : RING_TRAVEL);
  const leftRot = useSharedValue(reducedMotion ? 0 : -28);
  const rightRot = useSharedValue(reducedMotion ? 0 : 28);
  const leftScale = useSharedValue(reducedMotion ? 1 : 0.55);
  const rightScale = useSharedValue(reducedMotion ? 1 : 0.55);
  const ringsOpacity = useSharedValue(reducedMotion ? 1 : 0);

  // Lens + glow
  const lensScale = useSharedValue(reducedMotion ? 1 : 0.2);
  const lensOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const glowProgress = useSharedValue(reducedMotion ? 1 : 0);

  // Mark settle
  const markScale = useSharedValue(reducedMotion ? 1 : 0.92);

  // Particles
  const particlesProgress = useSharedValue(0);

  // Wordmark
  const wordmarkOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const wordmarkY = useSharedValue(reducedMotion ? 0 : 18);
  const wordmarkScale = useSharedValue(reducedMotion ? 1 : 0.94);

  // Global
  const contentOpacity = useSharedValue(reducedMotion ? 0 : 1);
  const containerOpacity = useSharedValue(1);
  const hapticTick = useSharedValue(0);

  const notifyDone = useCallback(() => {
    if (onDoneRef.current) onDoneRef.current();
  }, []);

  useEffect(() => {
    if (!ready || hasStartedRef.current) return;
    hasStartedRef.current = true;

    if (reducedMotion) {
      contentOpacity.value = withTiming(1, {
        duration: REDUCED_FADE_IN,
        easing: EASE_IN_OUT,
      });
      containerOpacity.value = withDelay(
        REDUCED_FADE_OUT_DELAY,
        withTiming(
          0,
          { duration: REDUCED_FADE_OUT, easing: EASE_IN_OUT },
          (finished) => {
            if (finished) runOnJS(notifyDone)();
          },
        ),
      );
      return;
    }

    // === 1. Rings fly in hard ===
    leftX.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    rightX.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    leftRot.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    rightRot.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    leftScale.value = withDelay(RINGS_DELAY, withSpring(1, SPRING_RING));
    rightScale.value = withDelay(RINGS_DELAY, withSpring(1, SPRING_RING));
    ringsOpacity.value = withDelay(
      RINGS_DELAY,
      withTiming(1, { duration: 320, easing: EASE_OUT }),
    );

    // === 2. Lens strong pop ===
    lensOpacity.value = withDelay(
      LENS_DELAY,
      withTiming(1, { duration: 160, easing: EASE_OUT }),
    );
    lensScale.value = withDelay(
      LENS_DELAY,
      withSequence(
        withSpring(1.18, SPRING_LENS),
        withSpring(1, SPRING_SETTLE),
      ),
    );

    // Glow expands strongly
    glowProgress.value = withDelay(
      LENS_DELAY,
      withTiming(1, { duration: 700, easing: EASE_OUT }),
    );

    // Particles burst
    particlesProgress.value = withDelay(
      PARTICLES_DELAY,
      withTiming(1, { duration: 680, easing: EASE_OUT }),
    );

    // Mark settles with bounce
    markScale.value = withDelay(
      LENS_DELAY + 40,
      withSequence(
        withSpring(1.04, { mass: 0.7, damping: 12, stiffness: 180 }),
        withSpring(1, SPRING_SETTLE),
      ),
    );

    // Haptic
    hapticTick.value = withDelay(
      HAPTIC_DELAY,
      withTiming(1, { duration: 1 }, (finished) => {
        if (finished) runOnJS(triggerLandingHaptic)();
      }),
    );

    // === 3. Wordmark ===
    wordmarkOpacity.value = withDelay(
      WORDMARK_DELAY,
      withTiming(1, { duration: 420, easing: EASE_OUT }),
    );
    wordmarkY.value = withDelay(
      WORDMARK_DELAY,
      withSpring(0, { mass: 0.85, damping: 14, stiffness: 130 }),
    );
    wordmarkScale.value = withDelay(
      WORDMARK_DELAY,
      withSpring(1, { mass: 0.85, damping: 14, stiffness: 130 }),
    );

    // === 4. Exit ===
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
  }, [
    containerOpacity,
    contentOpacity,
    glowProgress,
    hapticTick,
    leftRot,
    leftScale,
    leftX,
    lensOpacity,
    lensScale,
    markScale,
    notifyDone,
    particlesProgress,
    ready,
    reducedMotion,
    ringsOpacity,
    rightRot,
    rightScale,
    rightX,
    wordmarkOpacity,
    wordmarkScale,
    wordmarkY,
  ]);

  // Styles
  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const leftRingStyle = useAnimatedStyle(() => ({
    opacity: ringsOpacity.value,
    transform: [
      { translateX: leftX.value },
      { rotate: `${leftRot.value}deg` },
      { scale: leftScale.value },
    ],
  }));

  const rightRingStyle = useAnimatedStyle(() => ({
    opacity: ringsOpacity.value,
    transform: [
      { translateX: rightX.value },
      { rotate: `${rightRot.value}deg` },
      { scale: rightScale.value },
    ],
  }));

  const lensStyle = useAnimatedStyle(() => ({
    opacity: lensOpacity.value,
    transform: [{ scale: lensScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowProgress.value * 0.85,
    transform: [{ scale: 0.55 + 0.55 * glowProgress.value }],
  }));

  const markStyle = useAnimatedStyle(() => ({
    transform: [{ scale: markScale.value }],
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
    transform: [
      { translateY: wordmarkY.value },
      { scale: wordmarkScale.value },
    ],
  }));

  const ringColor = SPLASH_COLORS.text;
  const accent = SPLASH_COLORS.accent;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: SPLASH_COLORS.background },
        containerStyle,
      ]}
    >
      <StatusBar style="light" />

      <Animated.View style={[styles.center, contentStyle]}>
        <View
          style={styles.lockup}
          accessible
          accessibilityRole="image"
          accessibilityLabel="CollaPub"
        >
          <Animated.View style={[styles.mark, markStyle]}>
            {/* Strong coral glow */}
            <Animated.View
              pointerEvents="none"
              style={[styles.glow, glowStyle]}
            >
              <Svg width={GLOW} height={GLOW}>
                <Defs>
                  <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <Stop offset="0" stopColor={accent} stopOpacity="0.42" />
                    <Stop offset="0.4" stopColor={accent} stopOpacity="0.14" />
                    <Stop offset="1" stopColor={accent} stopOpacity="0" />
                  </RadialGradient>
                </Defs>
                <Circle
                  cx={GLOW / 2}
                  cy={GLOW / 2}
                  r={GLOW / 2}
                  fill="url(#glow)"
                />
              </Svg>
            </Animated.View>

            {/* Particles */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <Particle
                key={i}
                index={i}
                progress={particlesProgress}
              />
            ))}

            {/* Rings */}
            <Animated.View style={[styles.layer, leftRingStyle]}>
              <Ring cx={CX - D} color={ringColor} />
            </Animated.View>
            <Animated.View style={[styles.layer, rightRingStyle]}>
              <Ring cx={CX + D} color={ringColor} />
            </Animated.View>

            {/* Lens */}
            <Animated.View style={[styles.layer, lensStyle]}>
              <Svg width={W} height={H}>
                <Path d={LENS_PATH} fill={accent} />
              </Svg>
            </Animated.View>
          </Animated.View>

          <Animated.View style={wordmarkStyle}>
            <Wordmark color={SPLASH_COLORS.text} accentColor={accent} />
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
    gap: SPACING.lg,
  },
  mark: {
    width: W,
    height: H,
    alignItems: "center",
    justifyContent: "center",
  },
  layer: {
    position: "absolute",
    left: 0,
    top: 0,
    width: W,
    height: H,
  },
  glow: {
    position: "absolute",
    width: GLOW,
    height: GLOW,
    left: (W - GLOW) / 2,
    top: (H - GLOW) / 2,
  },
  particle: {
    position: "absolute",
    width: 8,
    height: 8,
    left: W / 2 - 4,
    top: H / 2 - 4,
  },
  particleDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
});