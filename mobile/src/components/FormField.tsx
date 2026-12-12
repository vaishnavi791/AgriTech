import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors } from '@/theme/tokens';

interface FormFieldProps extends TextInputProps {
  label: string;
  hint?: string;
}

export function FormField({ label, hint, ...inputProps }: FormFieldProps) {
  return (
    <View className="mb-4 gap-2">
      <Text className="font-body text-sm font-semibold text-ink">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        className="min-h-13 rounded-xl border border-line bg-white px-4 py-3 font-body text-base text-ink"
        placeholderTextColor={colors.secondaryText}
        selectionColor={colors.primary}
        {...inputProps}
      />
      {hint ? <Text className="font-body text-xs text-muted">{hint}</Text> : null}
    </View>
  );
}
