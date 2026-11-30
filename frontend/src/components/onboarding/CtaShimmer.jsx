import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  Easing,
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { MOTION } from "@/theme";

const SHIMMER_WIDTH = 96;
const SHIMMER_PAUSE_MS = 2000;
const SHIMMER_SWEEP_MS = 1100;
const SHIMMER_EASING = Easing.bezier(...MOTION.easeInOut);

export default function CtaShimmer({ active = true, width = 340 }) {
  const reduced = useReducedMotion();
  const sweep = useSharedValue(0);

  useEffect(() => {
    if (!active || reduced) {
      cancelAnimation(sweep);
      sweep.value = 0;
      return;
    }

    sweep.value = withRepeat(
      withSequence(
        withDelay(
          SHIMMER_PAUSE_MS,
          withTiming(1, { duration: SHIMMER_SWEEP_MS, easing: SHIMMER_EASING }),
        ),
        withTiming(0, { duration: 0 }),
      ),
      -1,
      false,
    );

    return () => {
      cancelAnimation(sweep);
    };
  }, [active, reduced, sweep]);

  const shimmerStyle = useAnimatedStyle(() => {
    const startX = -SHIMMER_WIDTH * 1.4;
    const endX = width + SHIMMER_WIDTH * 0.4;
    const tx = interpolate(sweep.value, [0, 1], [startX, endX]);

    return {
      opacity: sweep.value > 0.01 && sweep.value < 0.99 ? 1 : 0,
      transform: [{ translateX: tx }, { rotate: "-18deg" }],
    };
  });

  if (reduced) {
    return null;
  }

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.sheenWrap, shimmerStyle]}
    >
      <LinearGradient
        colors={[
          "rgba(255, 255, 255, 0)",
          "rgba(255, 255, 255, 0.22)",
          "rgba(255, 255, 255, 0)",
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheenWrap: {
    position: "absolute",
    top: -24,
    bottom: -24,
    left: 0,
    width: SHIMMER_WIDTH,
  },
});
