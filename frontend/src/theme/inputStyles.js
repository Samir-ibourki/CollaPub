import { FONTS } from "./tokens";

export const AUTH_COLORS = {
  violet: "#8547F5",
  deepViolet: "#6736D8",
  softLavender: "#E9DDFE",
  lightLavender: "#F4EEFF",
  lavenderMid: "#C9A9FF",
  background: "#F8F8FA",
  white: "#FFFFFF",
  inputBg: "#EEEEF2",
  border: "#E2E3EA",
  socialBorder: "#DFDFE6",
  text: "#111116",
  textSecondary: "#777B89",
  icon: "#4B4F5C",
  danger: "#DC2626",
  dangerBg: "#FEF2F2",
};

export const inputStyles = {
  inputContainer: {
    marginBottom: 14,
  },
  label: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: AUTH_COLORS.text,
    marginBottom: 7,
  },
  inputWrapper: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AUTH_COLORS.inputBg,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: "transparent",
    gap: 12,
  },
  inputFocused: {
    borderColor: AUTH_COLORS.violet,
    backgroundColor: AUTH_COLORS.lightLavender,
  },
  inputError: {
    borderColor: AUTH_COLORS.danger,
    backgroundColor: AUTH_COLORS.dangerBg,
  },
  errorText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: AUTH_COLORS.danger,
    marginTop: 6,
    marginLeft: 4,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 20,
    color: AUTH_COLORS.text,
    paddingVertical: 14,
  },
  eyeBtn: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: AUTH_COLORS.border,
  },
  dividerText: {
    marginHorizontal: 12,
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    color: AUTH_COLORS.text,
  },
  termsText: {
    textAlign: "center",
    fontFamily: FONTS.body,
    fontSize: 12,
    color: AUTH_COLORS.textSecondary,
    lineHeight: 18,
  },
  linkText: {
    color: AUTH_COLORS.violet,
    fontFamily: FONTS.bodySemiBold,
  },
};
