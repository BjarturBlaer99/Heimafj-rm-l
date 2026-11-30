import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '@/components/brand-mark';
import { Fonts } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

/* Website auth form header (components/auth-form.module.css): logo, Georgia
 * title and muted description. The website's "Mín fjármál" eyebrow is left out
 * here because the logo directly above already spells the name. */
export function AuthHeading({ description, title }: { title: string; description?: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.wrapper}>
      <BrandMark size={44} />
      <View>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{title}</Text>
        {description ? <Text style={[styles.description, { color: colors.textSecondary }]}>{description}</Text> : null}
      </View>
    </View>
  );
}

/* Website .alternative: centred prompt and link above a hairline. */
export function AuthAlternative({ disabled, label, onPress, prompt }: { prompt: string; label: string; onPress: () => void; disabled?: boolean }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.alternative, { borderTopColor: colors.hairline }]}>
      <Text style={[styles.prompt, { color: colors.textSecondary }]}>{prompt}</Text>
      <Pressable accessibilityRole="link" disabled={disabled} hitSlop={8} onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        <Text style={[styles.link, { color: colors.primary }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

export function AuthLink({ align = 'center', disabled, label, onPress }: { label: string; onPress: () => void; disabled?: boolean; align?: 'center' | 'end' }) {
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="link" disabled={disabled} hitSlop={8} onPress={onPress} style={({ pressed }) => [styles.inlineLink, { alignSelf: align === 'end' ? 'flex-end' : 'center' }, pressed && styles.pressed]}>
      <Text style={[styles.inlineLinkText, { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 36 },
  title: { fontFamily: Fonts?.serif, fontSize: 34, fontWeight: '400', letterSpacing: -1.2, lineHeight: 39 },
  description: { fontSize: 14, lineHeight: 25, marginTop: 14 },
  alternative: { alignItems: 'center', borderTopWidth: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 4, paddingTop: 19 },
  prompt: { fontSize: 13 },
  link: { fontSize: 13, fontWeight: '600' },
  inlineLink: { justifyContent: 'center', minHeight: 32 },
  inlineLinkText: { fontSize: 12, fontWeight: '500' },
  pressed: { opacity: 0.6 },
});
