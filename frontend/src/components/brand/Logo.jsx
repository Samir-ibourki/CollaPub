import Animated, { useAnimatedProps } from "react-native-reanimated";
import Svg, { Circle, Path } from "react-native-svg";
import { COLORS } from "@/theme";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Geometry inside a 100x100 viewBox
const VIEWBOX = 100;
const CX = 50;
const CY = 50;
const R = 36;
const STROKE_W = 7.5;

// 90 deg opening centered at 3 o'clock (45 deg -> 135 deg clockwise from 12 o'clock)
const GAP_DEG = 90;
const HALF_GAP = GAP_DEG / 2;
const TOP_DEG = 90 - HALF_GAP; // upper tip (1:30)
const BOT_DEG = 90 + HALF_GAP; // lower tip (4:30)

const toRad = (deg) => (deg * Math.PI) / 180;

const topX = CX + R * Math.sin(toRad(TOP_DEG));
const topY = CY - R * Math.cos(toRad(TOP_DEG));
const botX = CX + R * Math.sin(toRad(BOT_DEG));
const botY = CY - R * Math.cos(toRad(BOT_DEG));

// Single open SVG arc sweeping counterclockwise past 12 -> 9 -> 6 to the lower opening
const PATH_D = `M ${topX.toFixed(2)} ${topY.toFixed(2)} A ${R} ${R} 0 1 0 ${botX.toFixed(2)} ${botY.toFixed(2)}`;

// Exact arc length derived from radius and arc sweep angle
const ARC_DEG = 360 - GAP_DEG;
const PATH_LENGTH = (ARC_DEG / 360) * 2 * Math.PI * R;

// Coral dot centered inside the right opening (3 o'clock)
const DOT_CX = CX + R;
const DOT_CY = CY;
const DOT_R = 4.75;

/**
 * CollaPub temporary monogram ("C" open ring + coral dot).
 * Accepts optional Reanimated shared values (`strokeProgress`, `dotScale`)
 * so SplashScreen can drive the stroke-draw entrance while still allowing
 * this file to be swapped for a final static logo later.
 */
export default function Logo({
  size = 88,
  ringColor = COLORS.dark.text,
  dotColor = COLORS.dark.accent,
  strokeProgress,
  dotScale,
}) {
  const ringAnimatedProps = useAnimatedProps(() => {
    const progress = strokeProgress ? strokeProgress.value : 1;
    return {
      strokeDashoffset: PATH_LENGTH * (1 - progress),
      strokeOpacity: progress > 0.005 ? 1 : 0,
    };
  });

  const dotAnimatedProps = useAnimatedProps(() => {
    const scale = dotScale ? dotScale.value : 1;
    return {
      r: Math.max(0.01, DOT_R * scale),
      fillOpacity: scale > 0.01 ? 1 : 0,
    };
  });

  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
      accessible
      accessibilityLabel="CollaPub logo"
    >
      <AnimatedPath
        d={PATH_D}
        stroke={ringColor}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeDasharray={PATH_LENGTH}
        fill="none"
        animatedProps={ringAnimatedProps}
      />
      <AnimatedCircle
        cx={DOT_CX}
        cy={DOT_CY}
        fill={dotColor}
        animatedProps={dotAnimatedProps}
      />
    </Svg>
  );
}
