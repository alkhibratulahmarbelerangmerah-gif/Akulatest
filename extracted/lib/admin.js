export const isAdmin = () => String(process.env.EXPO_PUBLIC_IS_ADMIN || "false") === "true";
