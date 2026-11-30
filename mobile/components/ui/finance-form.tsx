import { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CaretLeftIcon, CaretRightIcon } from '@/components/ui/icons';
import { Fonts, Radius } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import { monthLabel, shiftMonth } from '@/lib/format';

export function FormSheet({ visible, title, subtitle, onClose, busy = false, children }: PropsWithChildren<{
  visible: boolean; title: string; subtitle?: string; onClose: () => void; busy?: boolean;
}>) {
  const { colors } = useAppTheme();
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => { if (!busy) onClose(); }}>
      <SafeAreaView testID="finance-form" accessibilityLabel={title} accessibilityViewIsModal style={[styles.sheet, { backgroundColor: colors.background }]}>
        <View style={[styles.sheetHeader, { borderBottomColor: colors.border }]}>
          <View style={styles.headingCopy}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{title}</Text>
            {subtitle ? <Text style={[styles.hint, { color: colors.textSecondary }]}>{subtitle}</Text> : null}
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Loka glugga" accessibilityState={{ disabled: busy }} disabled={busy} onPress={onClose} style={[styles.close, { backgroundColor: colors.surfaceMuted }, busy && styles.disabled]}>
            <Text style={[styles.closeText, { color: colors.textSecondary }]}>×</Text>
          </Pressable>
        </View>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" automaticallyAdjustKeyboardInsets={Platform.OS !== 'ios'} contentContainerStyle={styles.form}>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

export function FormField({ label, hint, style, ...props }: TextInputProps & { label: string; hint?: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput accessibilityLabel={label} placeholderTextColor={colors.textMuted} selectionColor={colors.primary} style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.borderStrong, color: colors.text }, props.multiline && styles.multiline, style]} {...props} />
      {hint ? <Text style={[styles.hint, { color: colors.textSecondary }]}>{hint}</Text> : null}
    </View>
  );
}

export function ChoiceChips({ label, value, options, onChange, disabled }: {
  label?: string; value: string; options: { label: string; value: string }[]; onChange: (value: string) => void; disabled?: boolean;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.field}>
      {label ? <Text style={[styles.label, { color: colors.text }]}>{label}</Text> : null}
      <View style={styles.choices}>
        {options.map((option) => (
          <Pressable key={option.value} accessibilityRole="radio" accessibilityLabel={option.label} accessibilityState={{ checked: option.value === value, disabled }} disabled={disabled} onPress={() => onChange(option.value)} style={({ pressed }) => [styles.chip, { backgroundColor: option.value === value ? colors.primarySoft : colors.surface, borderColor: option.value === value ? colors.primarySoft : colors.borderStrong }, (pressed || disabled) && styles.disabled]}>
            <Text style={[styles.chipLabel, { color: option.value === value ? colors.primary : colors.text }]}>{option.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function InlineNotice({ message, kind = 'error' }: { message: string; kind?: 'error' | 'success' }) {
  const { colors } = useAppTheme();
  return <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.notice, { backgroundColor: kind === 'error' ? colors.negativeSoft : colors.positiveSoft, borderColor: kind === 'error' ? colors.negativeSoft : colors.positiveTrack }]}><Text style={[styles.noticeText, { color: kind === 'error' ? colors.negative : colors.positive }]}>{message}</Text></View>;
}

export function MonthPicker({ value, onChange }: { value: string; onChange: (month: string) => void }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.monthPicker, { backgroundColor: colors.surface, borderColor: colors.borderStrong }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="Fyrri mánuður" onPress={() => onChange(shiftMonth(value, -1))} style={styles.monthArrow}><CaretLeftIcon color={colors.text} size={18} /></Pressable>
      <Text accessibilityLiveRegion="polite" style={[styles.monthLabel, { color: colors.text }]}>{monthLabel(value)}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Næsti mánuður" onPress={() => onChange(shiftMonth(value, 1))} style={styles.monthArrow}><CaretRightIcon color={colors.text} size={18} /></Pressable>
    </View>
  );
}

/* Website filter tabs: muted track, the selected option on a raised surface. */
export function SegmentedControl({ value, options, onChange }: { value: string; options: { label: string; value: string }[]; onChange: (value: string) => void }) {
  const { colors } = useAppTheme();
  return (
    <View accessibilityRole="tablist" style={[styles.segmented, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable key={option.value} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => onChange(option.value)} style={[styles.segment, active && { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.segmentLabel, { color: active ? colors.text : colors.textSecondary }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { flex: 1 },
  sheetHeader: { paddingHorizontal: 20, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  headingCopy: { flex: 1, gap: 5 },
  title: { fontFamily: Fonts?.serif, fontSize: 24, fontWeight: '400', letterSpacing: -0.9, lineHeight: 30 },
  close: { width: 40, height: 40, borderRadius: Radius.control, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 24, lineHeight: 26 },
  form: { alignSelf: 'center', width: '100%', maxWidth: 620, padding: 20, paddingBottom: 40, gap: 20 },
  field: { gap: 8 },
  label: { fontSize: 13, fontWeight: '500', opacity: 0.8 },
  input: { minHeight: 44, borderRadius: Radius.control, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16 },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  hint: { fontSize: 12, lineHeight: 18 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: Radius.control, borderWidth: 1, minHeight: 40, paddingVertical: 9, paddingHorizontal: 14, justifyContent: 'center' },
  chipLabel: { fontSize: 13, fontWeight: '500' },
  disabled: { opacity: 0.5 },
  notice: { borderRadius: Radius.card - 2, borderWidth: 1, padding: 14 },
  noticeText: { fontSize: 13, lineHeight: 20 },
  monthPicker: { borderWidth: 1, borderRadius: Radius.control, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  monthArrow: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  segmented: { borderRadius: Radius.card - 2, borderWidth: 1, flexDirection: 'row', gap: 4, padding: 4 },
  segment: { alignItems: 'center', borderColor: 'transparent', borderRadius: Radius.control, borderWidth: 1, flex: 1, justifyContent: 'center', minHeight: 40 },
  segmentLabel: { fontSize: 13, fontWeight: '500' },
  monthLabel: { fontSize: 14, fontWeight: '500', textTransform: 'capitalize' },
});
