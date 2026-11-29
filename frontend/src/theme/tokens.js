/**
 * Editorial Obsidian Design System Tokens for CollaPub.
 * Dark mode is default; light mode and introBackground are supported.
 */

export const PALETTE = {
  // Neutral dark (Obsidian)
  obsidian950: "#090A0D",
  obsidian900: "#12141A",
  obsidian850: "#1A1D26",
  obsidian800: "#232734",
  obsidian700: "#262A36",
  obsidian600: "#363C4D",
  slate400: "#848C9E",
  slate300: "#A1A8B8",
  chalk100: "#F4F5F7",

  // Neutral light (Alabaster)
  alabaster50: "#F6F7F9",
  white: "#FFFFFF",
  cloud100: "#EBEEF3",
  cloud200: "#E2E5EC",
  cloud300: "#C6CCD8",
  ink500: "#5F677A",
  ink700: "#4A5162",
  ink950: "#0D0F14",

  // Brand accents (no-logo compatible)
  signalCoral: "#FF6B4A",
  deepVermilion: "#C93B1E",

  // Trust / verified metrics (distinct from Paid Featured)
  cobaltDark: "#6B8BFF",
  cobaltLight: "#2B4ACB",

  // Paid / Featured (never looks like verification)
  goldTextDark: "#FCD34D",
  goldBgDark: "rgba(245, 158, 11, 0.16)",
  goldTextLight: "#92400E",
  goldBgLight: "#FEF3C7",

  // Semantic destructive
  red400: "#F87171",
  red600: "#DC2626",
};

export const COLORS = {
  dark: {
    mode: "dark",
    background: PALETTE.obsidian950,
    surface: PALETTE.obsidian900,
    surfaceElevated: PALETTE.obsidian850,
    surfacePressed: PALETTE.obsidian800,
    border: PALETTE.obsidian700,
    borderStrong: PALETTE.obsidian600,
    borderInput: PALETTE.slate400, // >= 3:1 UI boundary contrast
    text: PALETTE.chalk100,
    textSecondary: PALETTE.slate300,
    textMuted: PALETTE.slate400,
    primary: PALETTE.chalk100,
    onPrimary: PALETTE.ink950,
    accent: PALETTE.signalCoral,
    onAccent: PALETTE.ink950,
    secondary: PALETTE.cobaltDark,
    onSecondary: PALETTE.obsidian950,
    featuredBg: PALETTE.goldBgDark,
    featuredText: PALETTE.goldTextDark,
    destructive: PALETTE.red600,
    destructiveText: PALETTE.red400,
    onDestructive: PALETTE.white,
    scrim: "rgba(9, 10, 13, 0.72)",
    introBackground: PALETTE.alabaster50,
    introText: PALETTE.ink950,
    introTextMuted: PALETTE.ink500,
  },
  light: {
    mode: "light",
    background: PALETTE.alabaster50,
    surface: PALETTE.white,
    surfaceElevated: PALETTE.white,
    surfacePressed: PALETTE.cloud100,
    border: PALETTE.cloud200,
    borderStrong: PALETTE.cloud300,
    borderInput: PALETTE.ink500, // >= 3:1 UI boundary contrast
    text: PALETTE.ink950,
    textSecondary: PALETTE.ink700,
    textMuted: PALETTE.ink500,
    primary: PALETTE.ink950,
    onPrimary: PALETTE.white,
    accent: PALETTE.deepVermilion,
    onAccent: PALETTE.white,
    secondary: PALETTE.cobaltLight,
    onSecondary: PALETTE.white,
    featuredBg: PALETTE.goldBgLight,
    featuredText: PALETTE.goldTextLight,
    destructive: PALETTE.red600,
    destructiveText: PALETTE.red600,
    onDestructive: PALETTE.white,
    scrim: "rgba(13, 15, 20, 0.56)",
    introBackground: PALETTE.alabaster50,
    introText: PALETTE.ink950,
    introTextMuted: PALETTE.ink500,
  },
};

export const STATUS_COLORS = {
  dark: {
    pending: {
      label: "Pending",
      icon: "Hourglass",
      bg: "rgba(148, 163, 184, 0.16)",
      text: "#CBD5E1",
      border: "rgba(203, 213, 225, 0.28)",
    },
    negotiating: {
      label: "Negotiating",
      icon: "ChatCircleDots",
      bg: "rgba(251, 191, 36, 0.16)",
      text: "#FBBF24",
      border: "rgba(251, 191, 36, 0.34)",
    },
    accepted: {
      label: "Accepted",
      icon: "Handshake",
      bg: "rgba(45, 212, 191, 0.16)",
      text: "#2DD4BF",
      border: "rgba(45, 212, 191, 0.34)",
    },
    in_progress: {
      label: "In Progress",
      icon: "PlayCircle",
      bg: "rgba(96, 165, 250, 0.16)",
      text: "#60A5FA",
      border: "rgba(96, 165, 250, 0.34)",
    },
    completed: {
      label: "Completed",
      icon: "CheckCircle",
      bg: "rgba(74, 222, 128, 0.16)",
      text: "#4ADE80",
      border: "rgba(74, 222, 128, 0.34)",
    },
    rejected: {
      label: "Rejected",
      icon: "XCircle",
      bg: "rgba(248, 113, 113, 0.16)",
      text: "#F87171",
      border: "rgba(248, 113, 113, 0.34)",
    },
    cancelled: {
      label: "Cancelled",
      icon: "Prohibit",
      bg: "rgba(168, 162, 158, 0.16)",
      text: "#A8A29E",
      border: "rgba(168, 162, 158, 0.3)",
    },
  },
  light: {
    pending: {
      label: "Pending",
      icon: "Hourglass",
      bg: "#F1F5F9",
      text: "#475569",
      border: "#CBD5E1",
    },
    negotiating: {
      label: "Negotiating",
      icon: "ChatCircleDots",
      bg: "#FEF3C7",
      text: "#92400E",
      border: "#FCD34D",
    },
    accepted: {
      label: "Accepted",
      icon: "Handshake",
      bg: "#CCFBF1",
      text: "#0F766E",
      border: "#5EEAD4",
    },
    in_progress: {
      label: "In Progress",
      icon: "PlayCircle",
      bg: "#DBEAFE",
      text: "#1D4ED8",
      border: "#93C5FD",
    },
    completed: {
      label: "Completed",
      icon: "CheckCircle",
      bg: "#DCFCE7",
      text: "#15803D",
      border: "#86EFAC",
    },
    rejected: {
      label: "Rejected",
      icon: "XCircle",
      bg: "#FEE2E2",
      text: "#B91C1C",
      border: "#FCA5A5",
    },
    cancelled: {
      label: "Cancelled",
      icon: "Prohibit",
      bg: "#F5F5F4",
      text: "#57534E",
      border: "#D6D3D1",
    },
  },
};

export const FONTS = {
  display: "Outfit_800ExtraBold",
  headingBold: "Outfit_700Bold",
  headingSemiBold: "Outfit_600SemiBold",
  body: "WorkSans_400Regular",
  bodyMedium: "WorkSans_500Medium",
  bodySemiBold: "WorkSans_600SemiBold",
};

export const TYPOGRAPHY = {
  hero: {
    fontFamily: FONTS.display,
    fontSize: 42,
    lineHeight: 48,
    letterSpacing: -1.2,
  },
  h1: {
    fontFamily: FONTS.display,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.9,
  },
  h2: {
    fontFamily: FONTS.headingBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  h3: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  body: {
    fontFamily: FONTS.body,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontFamily: FONTS.body,
    fontSize: 13,
    lineHeight: 18,
  },
  eyebrow: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  button: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 16,
    lineHeight: 20,
  },
  badge: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
};

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  pill: 9999,
};

export const ICON_SIZES = {
  sm: 16,
  md: 20,
  lg: 24,
};

export const TOUCH_TARGET = {
  min: 44,
  androidMin: 48,
};

export const SHADOWS = {
  dark: {
    sm: {
      shadowColor: "#000000",
      shadowOpacity: 0.25,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    md: {
      shadowColor: "#000000",
      shadowOpacity: 0.35,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 5,
    },
    lg: {
      shadowColor: "#000000",
      shadowOpacity: 0.45,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 12 },
      elevation: 9,
    },
  },
  light: {
    sm: {
      shadowColor: "#0D0F14",
      shadowOpacity: 0.06,
      shadowRadius: 3,
      shadowOffset: { width: 0, height: 1 },
      elevation: 1,
    },
    md: {
      shadowColor: "#0D0F14",
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4,
    },
    lg: {
      shadowColor: "#0D0F14",
      shadowOpacity: 0.12,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 12 },
      elevation: 8,
    },
  },
};

export const MOTION = {
  fast: 150,
  base: 250,
  slow: 400,
  easeOut: [0.23, 1, 0.32, 1],
  easeInOut: [0.37, 0, 0.63, 1],
};
