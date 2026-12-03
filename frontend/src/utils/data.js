export const IMG = {
  c1: require("../../assets/img1.jpg"),
  c2: require("../../assets/img2.jpg"),
  c3: require("../../assets/img3.jpg"),
  c4: require("../../assets/img4.jpg"),
  c5: require("../../assets/img5.jpg"),
  c6: require("../../assets/img6.jpg"),
  c7: require("../../assets/img7.jpg"),
  c8: require("../../assets/img8.jpg"),
  c9: require("../../assets/img9.jpg"),
  c10: require("../../assets/img10.jpg"),
  loginHero: require("../../assets/login-hero.jpg"),
};

export const TOP_CARD = {
  id: "top",
  eyebrow: "BRAND CAMPAIGN",
  title: "Creator Launch",
  source: IMG.c7,
};

export const BELOW_CARDS = [
  { id: "c2", eyebrow: "FOOD", title: "Table Stories", source: IMG.c2 },
  { id: "c3", eyebrow: "BEAUTY", title: "Glow Edit", source: IMG.c3 },
  { id: "c4", eyebrow: "TRAVEL", title: "Atlas Escape", source: IMG.c4 },
  { id: "c5", eyebrow: "TECH ", title: "Studio Drop", source: IMG.c5 },
  { id: "c6", eyebrow: "FITNESS", title: "Active Run", source: IMG.c6 },
  { id: "c10", eyebrow: "COLLAB", title: "Brand Match", source: IMG.c10 },
];

// Side columns
export const SIDE_ROWS = [
  {
    offset: 2,
    left: { id: "sl2", eyebrow: "FASHION", title: "Lookbook", source: IMG.c8 },
    right: { id: "sr2", eyebrow: "BEAUTY", title: "Skincare", source: IMG.c9 },
  },
  {
    offset: 3,
    left: { id: "sl3", eyebrow: "TRAVEL", title: "Roadtrip", source: IMG.c4 },
    right: { id: "sr3", eyebrow: "FOOD", title: "Taste Lab", source: IMG.c2 },
  },
  {
    offset: 4,
    left: { id: "sl4", eyebrow: "TECH", title: "Gear Box", source: IMG.c5 },
    right: { id: "sr4", eyebrow: "BRAND", title: "Launch Day", source: IMG.c7 },
  },
  {
    offset: 5,
    left: { id: "sl5", eyebrow: "CREATOR", title: "Collabs", source: IMG.c3 },
    right: { id: "sr5", eyebrow: "LIFESTYLE", title: "Medina", source: IMG.c8 },
  },
  {
    offset: 6,
    left: { id: "sl6", eyebrow: "PARTNER", title: "Co-Create", source: IMG.c9 },
    right: { id: "sr6", eyebrow: "TRAVEL", title: "Retreat", source: IMG.c4 },
  },
];


export const TEXT = {
  email: "Email address",
  emailPlaceholder: "you@example.com",
  password: "Password",
  passwordPlaceholder: "Enter your password",
  forgot: "Forgot password?",
  submit: "Sign in",
  noAccount: "New to CollaPub?",
  createAccount: "Create account",
  errEmailRequired: "Enter your email address.",
  errEmailInvalid: "Enter a valid email, like you@example.com.",
  errPasswordRequired: "Enter your password.",
  errGeneric: "We could not sign you in. Check your details and try again.",
};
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
  warning: "#D97706",
  success: "#16A34A",
};

const TEXTlog = {
  emailPlaceholder: "Email address",
  passwordPlaceholder: "Password",
  forgot: "Forgot password?",
  submit: "Sign in",
  noAccount: "Don\u2019t have an account?",
  createAccount: "Create account",
  errEmailRequired: "Enter your email address.",
  errEmailInvalid: "Enter a valid email, like you@example.com.",
  errPasswordRequired: "Enter your password.",
  errGeneric: "We could not sign you in. Check your details and try again.",
};