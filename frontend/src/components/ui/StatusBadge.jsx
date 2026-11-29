import { View } from "react-native";
import { ChatCircleDotsIcon } from "phosphor-react-native/src/icons/ChatCircleDots";
import { CheckCircleIcon } from "phosphor-react-native/src/icons/CheckCircle";
import { HandshakeIcon } from "phosphor-react-native/src/icons/Handshake";
import { HourglassIcon } from "phosphor-react-native/src/icons/Hourglass";
import { PlayCircleIcon } from "phosphor-react-native/src/icons/PlayCircle";
import { ProhibitIcon } from "phosphor-react-native/src/icons/Prohibit";
import { XCircleIcon } from "phosphor-react-native/src/icons/XCircle";
import { useTheme } from "@/theme";
import { Text } from "./Text";

const ICON_MAP = {
  Hourglass: HourglassIcon,
  ChatCircleDots: ChatCircleDotsIcon,
  Handshake: HandshakeIcon,
  PlayCircle: PlayCircleIcon,
  CheckCircle: CheckCircleIcon,
  XCircle: XCircleIcon,
  Prohibit: ProhibitIcon,
};

/**
 * Collaboration status badge that always combines tint color + distinct Phosphor icon + label
 * so status is never conveyed by color alone.
 */
export function StatusBadge({ status = "pending", style }) {
  const { statusColors, radius, spacing } = useTheme();
  const config = statusColors[status] || statusColors.pending;
  const Icon = ICON_MAP[config.icon] || HourglassIcon;

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Status: ${config.label}`}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: spacing.xs + 2,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.xs,
          borderRadius: radius.pill,
          backgroundColor: config.bg,
          borderWidth: 1,
          borderColor: config.border,
        },
        style,
      ]}
    >
      <Icon size={14} weight="bold" color={config.text} />
      <Text variant="badge" color={config.text}>
        {config.label}
      </Text>
    </View>
  );
}
