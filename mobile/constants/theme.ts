import { Platform } from 'react-native';

/* Colour tokens mirror the website's CSS variables in app/globals.css
 * (--color-ink, --color-accent, --color-paper, ...). Translucent values use the
 * same alpha the website applies, e.g. text-ink/65 or border-line/10. */
export const palette = {
  light: {
    background: '#F9F9F7', // --color-paper
    surface: '#FFFFFF', // --color-surface
    surfaceMuted: '#EFF1F2', // --color-muted
    tint: '#F4F4EF', // --dashboard-tint
    text: '#1C2633', // --color-ink
    textSecondary: 'rgba(28, 38, 51, 0.68)',
    textMuted: 'rgba(28, 38, 51, 0.5)',
    border: 'rgba(35, 54, 78, 0.10)', // --color-line / .1
    borderStrong: 'rgba(35, 54, 78, 0.20)',
    hairline: 'rgba(35, 54, 78, 0.13)',
    track: 'rgba(35, 54, 78, 0.08)',
    primary: '#304AC0', // --color-accent
    onPrimary: '#FFFFFF',
    primarySoft: 'rgba(48, 74, 192, 0.10)',
    positive: '#1A7E62', // --color-moss
    positiveSoft: '#E7F7F0', // --color-mint
    positiveTrack: 'rgba(26, 126, 98, 0.14)',
    negative: '#C04C59', // --color-coral
    negativeSoft: 'rgba(192, 76, 89, 0.10)',
    warning: '#9B6500', // --color-gold
    lagoon: '#1E817A',
    barExpense: 'rgba(28, 38, 51, 0.74)',
    brand: '#25354A',
    shadow: '#18273A',
  },
  dark: {
    background: '#0E1521',
    surface: '#161F2F',
    surfaceMuted: '#202B3C',
    tint: '#121B28',
    text: '#F4F6FA',
    textSecondary: 'rgba(244, 246, 250, 0.68)',
    textMuted: 'rgba(244, 246, 250, 0.5)',
    border: 'rgba(244, 246, 250, 0.10)',
    borderStrong: 'rgba(244, 246, 250, 0.20)',
    hairline: 'rgba(244, 246, 250, 0.13)',
    track: 'rgba(244, 246, 250, 0.08)',
    primary: '#8096FF',
    onPrimary: '#090B10',
    primarySoft: 'rgba(128, 150, 255, 0.10)',
    positive: '#46C995',
    positiveSoft: '#11372C',
    positiveTrack: 'rgba(70, 201, 149, 0.14)',
    negative: '#FF7C88',
    negativeSoft: 'rgba(255, 124, 136, 0.10)',
    warning: '#F1C453',
    lagoon: '#53D2C1',
    barExpense: 'rgba(244, 246, 250, 0.74)',
    brand: '#25354A',
    shadow: '#000000',
  },
} as const;

export type AppColors = { [K in keyof (typeof palette)['light']]: string };

export const Colors = {
  light: {
    text: palette.light.text,
    background: palette.light.background,
    tint: palette.light.primary,
    icon: palette.light.textSecondary,
    tabIconDefault: palette.light.textMuted,
    tabIconSelected: palette.light.primary,
  },
  dark: {
    text: palette.dark.text,
    background: palette.dark.background,
    tint: palette.dark.primary,
    icon: palette.dark.textSecondary,
    tabIconDefault: palette.dark.textMuted,
    tabIconSelected: palette.dark.primary,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

/* Shared type styles taken from the website (globals.css, dashboard.module.css). */
export const Type = {
  pageTitle: { fontFamily: Fonts?.serif, fontSize: 30, fontWeight: '400', letterSpacing: -1.3, lineHeight: 36 },
  eyebrow: { fontSize: 11, fontWeight: '600', letterSpacing: 1.3, textTransform: 'uppercase' },
  sectionTitle: { fontSize: 16, fontWeight: '600', letterSpacing: -0.3, lineHeight: 22 },
  body: { fontSize: 14, lineHeight: 21 },
  small: { fontSize: 13, lineHeight: 20 },
  caption: { fontSize: 12, lineHeight: 17 },
  label: { fontSize: 13, fontWeight: '500' },
  value: { fontWeight: '500', fontVariant: ['tabular-nums'], letterSpacing: -0.5 },
} as const;

export const Radius = { control: 6, card: 10, panel: 12, mark: 7 } as const;
