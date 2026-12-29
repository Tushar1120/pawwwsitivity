/**
 * Pawsitivity theme for Astryx. After changing this file run: npm run theme
 *
 * Shape rule: only name tags are pills. Controls get 12px corners, panels 16px,
 * photos run edge to edge on phones. That keeps the collar tag the one thing you remember.
 */
import { defineTheme } from "@astryxdesign/core/theme";

const leaf = "#33694c", leafDark = "#28543d", ink = "#21352b", soft = "#54665b", line = "#d5e0d3", mint = "#e1eee0", rose = "#a13f57", blush = "#f8e4e7", brass = "#f0c46b", paper = "#f5f8f2", white = "#ffffff";

export const colorModes = ["light"] as const;
export const pawsitivityTheme = defineTheme({
  name: "pawsitivity",
  typography: { scale: { base: 16, ratio: 1.2 } },
  motion: { fast: 140, medium: 260, ratio: 0.75 },
  tokens: {
    "--font-family-body": "var(--font-mukta, system-ui), system-ui, sans-serif",
    "--font-family-heading": "var(--font-baloo, system-ui), system-ui, sans-serif",
    "--text-supporting-size": "14px",
    "--size-element-sm": "36px", "--size-element-md": "44px", "--size-element-lg": "52px",
    "--radius-inner": "8px", "--radius-element": "12px", "--radius-container": "16px", "--radius-page": "24px",
    "--focus-outline-color": rose, "--focus-outline-width": "3px", "--focus-outline-offset": "2px",
    "--color-accent": leaf, "--color-accent-muted": mint, "--color-on-accent": white, "--color-text-accent": leaf, "--color-icon-accent": leaf,
    "--color-neutral": "#e6eee4", "--color-background-body": paper, "--color-background-surface": white, "--color-background-card": white, "--color-background-popover": white,
    "--color-background-muted": "#edf3ea", "--color-background-inverted": ink, "--color-background-error-inverted": "#8d2f45",
    "--color-text-primary": ink, "--color-text-secondary": soft, "--color-icon-primary": ink, "--color-icon-secondary": soft,
    "--color-text-disabled": "#93a297", "--color-icon-disabled": "#93a297",
    "--color-border": line, "--color-border-emphasized": "#bccbbb", "--color-border-control": "#7f9185",
    "--color-overlay": "rgba(25, 41, 33, 0.55)", "--color-overlay-hover": "rgba(33, 53, 43, 0.06)", "--color-overlay-pressed": "rgba(33, 53, 43, 0.12)",
    "--color-skeleton": "#d3dfd1", "--color-track": "#d3dfd1",
    "--color-error": rose, "--color-error-muted": blush, "--color-text-error": "#8d2f45", "--color-on-error-muted": "#6f2233",
    "--color-success": leaf, "--color-success-muted": mint, "--color-text-success": leafDark, "--color-on-success-muted": leafDark,
    "--color-warning": brass, "--color-warning-muted": "#fbefd2", "--color-text-warning": "#76500b", "--color-on-warning-muted": "#5c3f0a",
    "--color-info": leaf, "--color-info-muted": mint, "--color-text-info": leafDark, "--color-on-info-muted": leafDark,
  },
  components: {
    button: { base: { fontWeight: "600" }, "variant:destructive": { backgroundColor: rose, color: white } },
    "toggle-button": { base: { backgroundColor: white, borderColor: "#bccbbb", borderWidth: "1px", borderStyle: "solid", fontWeight: "400" }, "isPressed:true": { backgroundColor: leaf, borderColor: leaf, color: white, fontWeight: "600" } },
    "bottom-sheet": { base: { backgroundColor: white } },
  },
});
