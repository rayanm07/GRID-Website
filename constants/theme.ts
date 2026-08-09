/**
 * =============================================================================
 * THEME CONFIG — edit brand colors from this single file.
 * These map to CSS variables defined in app/globals.css, and to the Tailwind
 * theme in tailwind config via the `brand` color family.
 * =============================================================================
 */

export const theme = {
  colors: {
    dark: {
      background: "#0E0E17", // deep ink
      foreground: "#F4F2EC", // off-white
      accent: "#6D62E8", // indigo
      accentSoft: "#8B82F0",
      surface: "#16161F",
      border: "#26262F",
      muted: "#9A98A8",
    },
    light: {
      background: "#F4F2EC",
      foreground: "#0E0E17",
      accent: "#6D62E8",
      accentSoft: "#544AC7",
      surface: "#FFFFFF",
      border: "#E5E3DC",
      muted: "#6B6975",
    },
  },
};
