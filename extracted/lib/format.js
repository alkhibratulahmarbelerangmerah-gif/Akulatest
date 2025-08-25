export const BRAND = {
  primary: process.env.EXPO_PUBLIC_BRAND_PRIMARY || "#FFD700",
  bg: process.env.EXPO_PUBLIC_BRAND_BG || "#0D0D10",
  card: process.env.EXPO_PUBLIC_BRAND_CARD || "#1E1E25",
  border: "rgba(215,193,107,.25)",
};
export const appName = process.env.EXPO_PUBLIC_APP_NAME || "WKBM";
export const rm = (n) => `RM ${Number(n || 0).toFixed(2)}`;
export const dmy = (iso) => (iso ? iso.slice(0, 10) : "-");
