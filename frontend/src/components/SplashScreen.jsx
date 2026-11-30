import { useCallback, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, { Circle, Defs, Path, RadialGradient, Stop, LinearGradient } from "react-native-svg";
import * as Haptics from "expo-haptics";
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Wordmark from "@/components/brand/Wordmark";
import { COLORS, MOTION, SPACING } from "@/theme";

const SPLASH_COLORS = COLORS.dark;
const EASE_OUT = Easing.bezier(...MOTION.easeOut);
const EASE_IN_OUT = Easing.bezier(...MOTION.easeOut);
const EASE_BACK = Easing.bezier(0.34, 1.56, 0.64, 1);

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
const RING_TRAVEL = 140;

// Timeline — tightened for more momentum
const RINGS_DELAY = 60;
const LENS_DELAY = 520;
const PARTICLES_DELAY = 560;
const SHIMMER_DELAY = 900;
const HAPTIC_DELAY = 600;
const WORDMARK_DELAY = 820;
const IDLE_DELAY = 1400;
const FADE_OUT_DELAY = 2000;
const FADE_OUT_DURATION = 420;

const REDUCED_FADE_IN = 160;
const REDUCED_FADE_OUT_DELAY = 580;
const REDUCED_FADE_OUT = 160;

const SPRING_RING = { mass: 0.8, damping: 12, stiffness: 160 };
const SPRING_LENS = { mass: 0.6, damping: 10, stiffness: 220 };
const SPRING_SETTLE = { mass: 0.75, damping: 13, stiffness: 170 };

function triggerLandingHaptic() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}
function triggerExitHaptic() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

function Ring({ cx, color, gradientId }) {
  return (
    <Svg width={W} height={H}>
      <Circle cx={cx} cy={CY} r={R} stroke={color} strokeWidth={STROKE} fill="none" />
    </Svg>
  );
}

// Particle with individual rotation + trailing scale for a comet feel
function Particle({ index, progress }) {
  const count = 10;
  const angle = (index / count) * Math.PI * 2 + (index % 2 ? 0.35 : -0.2);
  const distance = 46 + (index % 3) * 14;
  const size = 4 + (index % 3) * 2;

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    // ease-out curve per particle for staggered feel
    const eased = 1 - Math.pow(1 - p, 2.4);
    const x = Math.cos(angle) * distance * eased;
    const y = Math.sin(angle) * distance * eased - p * 6; // slight upward drift
    const opacity = p < 0.25 ? p * 4 : Math.max(0, 1 - (p - 0.25) * 1.25);
    const scale = (0.3 + p * 1.1) * (index % 2 ? 1 : 0.75);
    return {
      opacity,
      transform: [
        { translateX: x },
        { translateY: y },
        { scale },
        { rotate: `${p * 180 * (index % 2 ? 1 : -1)}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.particle, style]}>
      <View
        style={[
          styles.particleDot,
          { backgroundColor: index % 3 === 0 ? SPLASH_COLORS.text : SPLASH_COLORS.accent, width: size, height: size, borderRadius: size / 2 },
        ]}
      />
    </Animated.View>
  );
}

// Shimmer sweep across the lens
function Shimmer({ progress }) {
  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const x = interpolate(p, [0, 1], [-W, W]);
    return { transform: [{ translateX: x }], opacity: p > 0 && p < 1 ? 1 : 0 };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.layer, styles.shimmerClip, style]}>
      <Svg width={W} height={H}>
        <Defs>
          <LinearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#fff" stopOpacity="0" />
            <Stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
            <Stop offset="1" stopColor="#fff" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Path d={LENS_PATH} fill="url(#shimmer)" />
      </Svg>
    </Animated.View>
  );
}

export default function SplashScreen({ ready = true, onDone }) {
  const reducedMotion = useReducedMotion();
  const hasStartedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  // Rings — orbit in from opposite arcs
  const leftX = useSharedValue(reducedMotion ? 0 : -RING_TRAVEL);
  const rightX = useSharedValue(reducedMotion ? 0 : RING_TRAVEL);
  const leftRot = useSharedValue(reducedMotion ? 0 : -55);
  const rightRot = useSharedValue(reducedMotion ? 0 : 55);
  const leftScale = useSharedValue(reducedMotion ? 1 : 0.4);
  const rightScale = useSharedValue(reducedMotion ? 1 : 0.4);
  const ringsOpacity = useSharedValue(reducedMotion ? 1 : 0);

  // Lens + glow + shimmer
  const lensScale = useSharedValue(reducedMotion ? 1 : 0.15);
  const lensOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const lensRot = useSharedValue(reducedMotion ? 0 : -90);
  const glowProgress = useSharedValue(reducedMotion ? 1 : 0);
  const shimmerProgress = useSharedValue(0);

  // Mark + idle breathing
  const markScale = useSharedValue(reducedMotion ? 1 : 0.9);
  const idlePulse = useSharedValue(0);

  // Particles
  const particlesProgress = useSharedValue(0);

  // Wordmark
  const wordmarkOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const wordmarkY = useSharedValue(reducedMotion ? 0 : 26);
  const wordmarkScale = useSharedValue(reducedMotion ? 1 : 0.92);
  const wordmarkBlur = useSharedValue(reducedMotion ? 0 : 1);

  // Background ambience — subtle radial bloom behind everything
  const bgBloom = useSharedValue(reducedMotion ? 1 : 0);

  // Global
  const contentOpacity = useSharedValue(reducedMotion ? 0 : 1);
  const containerOpacity = useSharedValue(1);
  const exitScale = useSharedValue(1);
  const hapticTick = useSharedValue(0);

  const notifyDone = useCallback(() => {
    if (onDoneRef.current) onDoneRef.current();
  }, []);

  useEffect(() => {
    if (!ready || hasStartedRef.current) return;
    hasStartedRef.current = true;

    if (reducedMotion) {
      contentOpacity.value = withTiming(1, { duration: REDUCED_FADE_IN, easing: EASE_IN_OUT });
      containerOpacity.value = withDelay(
        REDUCED_FADE_OUT_DELAY,
        withTiming(0, { duration: REDUCED_FADE_OUT, easing: EASE_IN_OUT }, (finished) => {
          if (finished) runOnJS(notifyDone)();
        }),
      );
      return;
    }

    // === 0. Background bloom wakes up first ===
    bgBloom.value = withTiming(1, { duration: 900, easing: EASE_OUT });

    // === 1. Rings orbit in with overshoot ===
    leftX.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    rightX.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    leftRot.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    rightRot.value = withDelay(RINGS_DELAY, withSpring(0, SPRING_RING));
    leftScale.value = withDelay(RINGS_DELAY, withSpring(1, SPRING_RING));
    rightScale.value = withDelay(RINGS_DELAY, withSpring(1, SPRING_RING));
    ringsOpacity.value = withDelay(RINGS_DELAY, withTiming(1, { duration: 260, easing: EASE_OUT }));

    // === 2. Lens spins in + pops ===
    lensOpacity.value = withDelay(LENS_DELAY, withTiming(1, { duration: 140, easing: EASE_OUT }));
    lensRot.value = withDelay(LENS_DELAY, withSpring(0, { mass: 0.7, damping: 12, stiffness: 140 }));
    lensScale.value = withDelay(
      LENS_DELAY,
      withSequence(
        withSpring(1.22, SPRING_LENS),
        withSpring(1, SPRING_SETTLE),
      ),
    );

    // Glow blooms
    glowProgress.value = withDelay(LENS_DELAY, withTiming(1, { duration: 750, easing: EASE_OUT }));

    // === 3. Particle burst (comet trails) ===
    particlesProgress.value = withDelay(PARTICLES_DELAY, withTiming(1, { duration: 720, easing: EASE_OUT }));

    // Mark settles with bounce
    markScale.value = withDelay(
      LENS_DELAY + 30,
      withSequence(
        withSpring(1.06, { mass: 0.65, damping: 11, stiffness: 190 }),
        withSpring(1, SPRING_SETTLE),
      ),
    );

    // === 4. Shimmer sweep across the lens ===
    shimmerProgress.value = withDelay(
      SHIMMER_DELAY,
      withTiming(1, { duration: 620, easing: Easing.inOut(Easing.quad) }),
    );

    // === 5. Idle breathing pulse (runs until exit) ===
    idlePulse.value = withDelay(
      IDLE_DELAY,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 900, easing: EASE_IN_OUT }),
          withTiming(0, { duration: 900, easing: EASE_IN_OUT }),
        ),
        -1,
        false,
      ),
    );

    // Haptics — landing + a light tick on shimmer
    hapticTick.value = withDelay(
      HAPTIC_DELAY,
      withTiming(1, { duration: 1 }, (finished) => {
        if (finished) runOnJS(triggerLandingHaptic)();
      }),
    );

    // === 6. Wordmark rises with a soft blur-to-sharp feel ===
    wordmarkOpacity.value = withDelay(WORDMARK_DELAY, withTiming(1, { duration: 380, easing: EASE_OUT }));
    wordmarkY.value = withDelay(WORDMARK_DELAY, withSpring(0, { mass: 0.8, damping: 13, stiffness: 140 }));
    wordmarkScale.value = withDelay(WORDMARK_DELAY, withSpring(1, { mass: 0.8, damping: 13, stiffness: 140 }));
    wordmarkBlur.value = withDelay(WORDMARK_DELAY, withTiming(0, { duration: 420, easing: EASE_OUT }));

    // === 7. Cinematic exit: scale up + fade (zoom-through feel) ===
    containerOpacity.value = withDelay(
      FADE_OUT_DELAY,
      withTiming(0, { duration: FADE_OUT_DURATION, easing: EASE_IN_OUT }, (finished) => {
        if (finished) runOnJS(notifyDone)();
      }),
    );
    exitScale.value = withDelay(
      FADE_OUT_DELAY,
      withTiming(1.08, { duration: FADE_OUT_DURATION, easing: EASE_IN_OUT }, (finished) => {
        if (finished) runOnJS(triggerExitHaptic)();
      }),
    );
  }, [
    bgBloom, containerOpacity, contentOpacity, exitScale, glowProgress, hapticTick,
    idlePulse, leftRot, leftScale, leftX, lensOpacity, lensRot, lensScale,
    markScale, notifyDone, particlesProgress, ready, reducedMotion, ringsOpacity,
    rightRot, rightScale, rightX, shimmerProgress, wordmarkBlur, wordmarkOpacity,
    wordmarkScale, wordmarkY,
  ]);

  // Styles
  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: exitScale.value }],
  }));

  const contentStyle = useAnimatedStyle(() => ({ opacity: contentOpacity.value }));

  const bgBloomStyle = useAnimatedStyle(() => ({
    opacity: 0.5 * bgBloom.value,
    transform: [{ scale: 0.7 + 0.3 * bgBloom.value }],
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
    transform: [
      { scale: lensScale.value },
      { rotate: `${lensRot.value}deg` },
    ],
  }));

  const glowStyle = useAnimatedStyle(() => {
    const breathe = 1 + idlePulse.value * 0.06;
    return {
      opacity: glowProgress.value * (0.75 + idlePulse.value * 0.2),
      transform: [{ scale: (0.55 + 0.55 * glowProgress.value) * breathe }],
    };
  });

  const markStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: markScale.value * (1 + idlePulse.value * 0.015) },
    ],
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
    transform: [
      { translateY: wordmarkY.value },
      { scale: wordmarkScale.value },
    ],
    // subtle blur-to-sharp (iOS 14+ / Android experimental)
    filter: [{ blur: wordmarkBlur.value * 6 }],
  }));

  const ringColor = SPLASH_COLORS.text;
  const accent = SPLASH_COLORS.accent;

  return (
    <Animated.View
      style={[styles.container, { backgroundColor: SPLASH_COLORS.background }, containerStyle]}
    >
      <StatusBar style="light" />

      {/* Ambient background bloom */}
      <Animated.View pointerEvents="none" style={[styles.bgBloom, bgBloomStyle]}>
        <Svg width={GLOW * 1.6} height={GLOW * 1.6}>
          <Defs>
            <RadialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={accent} stopOpacity="0.12" />
              <Stop offset="0.55" stopColor={accent} stopOpacity="0.04" />
              <Stop offset="1" stopColor={accent} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={(GLOW * 1.6) / 2} cy={(GLOW * 1.6) / 2} r={(GLOW * 1.6) / 2} fill="url(#bgGlow)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.center, contentStyle]}>
        <View style={styles.lockup} accessible accessibilityRole="image" accessibilityLabel="CollaPub">
          <Animated.View style={[styles.mark, markStyle]}>
            {/* Coral glow with breathing */}
            <Animated.View pointerEvents="none" style={[styles.glow, glowStyle]}>
              <Svg width={GLOW} height={GLOW}>
                <Defs>
                  <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <Stop offset="0" stopColor={accent} stopOpacity="0.42" />
                    <Stop offset="0.4" stopColor={accent} stopOpacity="0.14" />
                    <Stop offset="1" stopColor={accent} stopOpacity="0" />
                  </RadialGradient>
                </Defs>
                <Circle cx={GLOW / 2} cy={GLOW / 2} r={GLOW / 2} fill="url(#glow)" />
              </Svg>
            </Animated.View>

            {/* Comet particles */}
            {Array.from({ length: 10 }, (_, i) => (
              <Particle key={i} index={i} progress={particlesProgress} />
            ))}

            {/* Rings */}
            <Animated.View style={[styles.layer, leftRingStyle]}>
              <Ring cx={CX - D} color={ringColor} />
            </Animated.View>
            <Animated.View style={[styles.layer, rightRingStyle]}>
              <Ring cx={CX + D} color={ringColor} />
            </Animated.View>

            {/* Lens with spin-in */}
            <Animated.View style={[styles.layer, lensStyle]}>
              <Svg width={W} height={H}>
                <Path d={LENS_PATH} fill={accent} />
              </Svg>
            </Animated.View>

            {/* Shimmer sweep */}
            <Shimmer progress={shimmerProgress} />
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
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  lockup: { alignItems: "center", gap: SPACING.lg },
  mark: { width: W, height: H, alignItems: "center", justifyContent: "center" },
  layer: { position: "absolute", left: 0, top: 0, width: W, height: H },
  glow: {
    position: "absolute",
    width: GLOW,
    height: GLOW,
    left: (W - GLOW) / 2,
    top: (H - GLOW) / 2,
  },
  bgBloom: {
    position: "absolute",
    alignSelf: "center",
    top: "30%",
    width: GLOW * 1.6,
    height: GLOW * 1.6,
  },
  shimmerClip: { overflow: "hidden" },
  particle: { position: "absolute", width: 10, height: 10, left: W / 2 - 5, top: H / 2 - 5 },
  particleDot: { width: 5, height: 5, borderRadius: 3 },
});