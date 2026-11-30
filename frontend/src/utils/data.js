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
