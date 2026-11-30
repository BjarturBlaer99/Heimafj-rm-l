import { forwardRef } from 'react';
import { StyleSheet, Text, TextInput, type TextInputInstance, type TextInputProps, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

type AuthFieldProps = TextInputProps & {
  label: string;
};

/* Website auth form fields: 13px medium label, 48px input, line/20 border, 8px radius. */
export const AuthField = forwardRef<TextInputInstance, AuthFieldProps>(function AuthField(
  { label, style, ...props },
  ref,
) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.primary}
        style={[
          styles.input,
          { backgroundColor: colors.surface, borderColor: colors.borderStrong, color: colors.text },
          style,
        ]}
        {...props}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.8,
  },
  input: {
    borderRadius: Radius.card - 2,
    borderWidth: 1,
    fontSize: 16,
    height: 48,
    paddingHorizontal: 14,
  },
});
