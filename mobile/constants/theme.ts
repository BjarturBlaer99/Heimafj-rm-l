import { Platform } from 'react-native';

/* Colour tokens mirror the website's CSS variables in app/globals.css
 * (--color-ink, --color-accent, --color-paper, ...). Translucent values use the
 * same alpha the website applies, e.g. text-ink/65 or border-line/10. */
export const palette = {
  light: {
    background: '#FAF6F1', // --color-paper (warm ivory)
    surface: '#FFFFFF', // --color-surface
    surfaceMuted: '#F3EDE8', // --color-muted
    tint: '#F6F0EA', // --dashboard-tint
    text: '#282320', // --color-ink (warm charcoal)
    textSecondary: 'rgba(40, 35, 32, 0.68)',
    textMuted: 'rgba(40, 35, 32, 0.5)',
    border: 'rgba(88, 62, 50, 0.10)', // --color-line / .1
    borderStrong: 'rgba(88, 62, 50, 0.20)',
    hairline: 'rgba(88, 62, 50, 0.13)',
    track: 'rgba(88, 62, 50, 0.08)',
    primary: '#590D3D', // --color-accent (deep plum)
    primaryStrong: '#43092E', // --color-accent-strong (pressed)
    onPrimary: '#FFFFFF',
    primarySoft: 'rgba(89, 13, 61, 0.10)',
    positive: '#287451', // --color-moss
    positiveSoft: '#E4F0E9', // --color-mint
    positiveTrack: 'rgba(40, 116, 81, 0.14)',
    negative: '#B33D46', // --color-coral
    negativeSoft: 'rgba(179, 61, 70, 0.10)',
    warning: '#9B6500', // --color-gold
    lagoon: '#1E817A',
    barExpense: 'rgba(40, 35, 32, 0.74)',
    brand: '#925B77', // dusty mauve logo accent
    shadow: '#301824',
  },
  dark: {
    background: '#181115',
    surface: '#22191F',
    surfaceMuted: '#2F232A',
    tint: '#1D151A',
    text: '#F6EFF2',
    textSecondary: 'rgba(246, 239, 242, 0.68)',
    textMuted: 'rgba(246, 239, 242, 0.5)',
    border: 'rgba(246, 239, 242, 0.10)',
    borderStrong: 'rgba(246, 239, 242, 0.20)',
    hairline: 'rgba(246, 239, 242, 0.13)',
    track: 'rgba(246, 239, 242, 0.08)',
    primary: '#DEA0C4',
    primaryStrong: '#EAB8D4',
    onPrimary: '#260A1C',
    primarySoft: 'rgba(222, 160, 196, 0.12)',
    positive: '#60C494',
    positiveSoft: '#143426',
    positiveTrack: 'rgba(96, 196, 148, 0.14)',
    negative: '#F07A84',
    negativeSoft: 'rgba(240, 122, 132, 0.10)',
    warning: '#F1C453',
    lagoon: '#53D2C1',
    barExpense: 'rgba(246, 239, 242, 0.74)',
    brand: '#C58DAA',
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
