/**
 * Pawsitivity theme for Astryx. After changing this file run: npm run theme
 *
 * Shape rule: animals live behind arched doors, people are circles, name tags are pills.
 * Controls get 14px corners, panels 24px. Keep the arch for animals only.
 */
import { defineTheme } from "@astryxdesign/core/theme";

const berry = "#a52843", berryDark = "#861d35", ink = "#42182a", soft = "#6f3f4b", line = "#f0d3c6", petal = "#fbe0d8", blush = "#f7c8c0", marigold = "#f6b95a", cream = "#fff2e4", card = "#fffaf4", white = "#ffffff", alarm = "#a3270f";

export const colorModes = ["light"] as const;
export const pawsitivityTheme = defineTheme({
  name: "pawsitivity",
  typography: { scale: { base: 16, ratio: 1.2 } },
  motion: { fast: 140, medium: 260, ratio: 0.75 },
  tokens: {
    "--font-family-body": "var(--font-body, system-ui), system-ui, sans-serif",
    "--font-family-heading": "var(--font-display, system-ui), system-ui, sans-serif",
    "--text-supporting-size": "14px",
    "--size-element-sm": "38px", "--size-element-md": "46px", "--size-element-lg": "52px",
    "--radius-inner": "10px", "--radius-element": "14px", "--radius-container": "20px", "--radius-page": "28px",
    "--focus-outline-color": ink, "--focus-outline-width": "3px", "--focus-outline-offset": "2px",
    "--color-accent": berry, "--color-accent-muted": petal, "--color-on-accent": white, "--color-text-accent": berry, "--color-icon-accent": berry,
    "--color-neutral": petal, "--color-background-body": cream, "--color-background-surface": card, "--color-background-card": card, "--color-background-popover": card,
    "--color-background-muted": petal, "--color-background-inverted": ink, "--color-background-error-inverted": alarm,
    "--color-text-primary": ink, "--color-text-secondary": soft, "--color-icon-primary": ink, "--color-icon-secondary": soft,
    "--color-text-disabled": "#a98087", "--color-icon-disabled": "#a98087",
    "--color-border": line, "--color-border-emphasized": "#e2b5a9", "--color-border-control": "#a3676e",
    "--color-overlay": "rgba(42, 14, 26, 0.58)", "--color-overlay-hover": "rgba(66, 24, 42, 0.06)", "--color-overlay-pressed": "rgba(66, 24, 42, 0.12)",
    "--color-skeleton": "#f5d5ca", "--color-track": "#f0d3c6",
    "--color-error": alarm, "--color-error-muted": "#ffdccf", "--color-text-error": alarm, "--color-on-error-muted": "#7c1c0a",
    "--color-success": berry, "--color-success-muted": petal, "--color-text-success": berryDark, "--color-on-success-muted": berryDark,
    "--color-warning": marigold, "--color-warning-muted": "#fde6c4", "--color-text-warning": "#6d420a", "--color-on-warning-muted": "#5c3608",
    "--color-info": berry, "--color-info-muted": petal, "--color-text-info": berryDark, "--color-on-info-muted": berryDark,
  },
  components: {
    button: { base: { fontWeight: "600", paddingInline: "16px" }, "variant:destructive": { backgroundColor: alarm, color: white } },
    "toggle-button": { base: { backgroundColor: card, borderColor: "#e2b5a9", borderWidth: "1px", borderStyle: "solid", fontWeight: "500" }, "isPressed:true": { backgroundColor: ink, borderColor: ink, color: cream, fontWeight: "600" } },
    "bottom-sheet": { base: { backgroundColor: card } },
  },
});
