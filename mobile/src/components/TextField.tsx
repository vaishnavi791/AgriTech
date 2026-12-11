import { Text, TextInput, View } from 'react-native';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words';
  error?: string;
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  error,
}: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-agri-text">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        className={[
          'min-h-[52px] rounded-xl border bg-white px-4 text-base text-agri-text',
          error ? 'border-red-600' : 'border-agri-border',
        ].join(' ')}
      />
      {error ? (
        <Text className="text-sm text-red-700">{error}</Text>
      ) : null}
    </View>
  );
}
