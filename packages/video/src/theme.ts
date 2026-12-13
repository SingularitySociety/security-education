export const theme = {
  background: "#f4f7fc",
  surface: "#ffffff",
  surfaceRaised: "#e6ecf5",
  text: "#0f172a",
  textMuted: "#5b6b82",
  onColor: "#ffffff",
  accent: "#2563eb",
  accentSoft: "#7c3aed",
  danger: "#e11d48",
  warning: "#d97706",
  safe: "#059669",
  paper: "#ffffff",
  paperText: "#1f2937",
  device: "#111827",
  codeBackground: "#0f172a",
  codeText: "#e2e8f0",
  radius: 28,
  shadow: "0 30px 60px -28px rgba(15, 23, 42, 0.28), 0 4px 14px rgba(15, 23, 42, 0.06)",
  fontFamily: '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif',
} as const;

const HEX_COLOR = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;

/** A #rrggbb colour at the given opacity, for soft tinted backgrounds. */
export const tint = (hex: string, alpha: number): string => {
  const match = HEX_COLOR.exec(hex);
  if (!match) throw new Error(`tint needs a #rrggbb colour, got ${hex}`);
  const [red, green, blue] = match.slice(1).map((pair) => Number.parseInt(pair, 16));
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

/** A white card with a soft drop shadow: the base of every panel on a slide. */
export const cardStyle = {
  backgroundColor: theme.surface,
  borderRadius: theme.radius,
  boxShadow: theme.shadow,
  border: `1px solid ${tint("#0f172a", 0.06)}`,
} as const;
