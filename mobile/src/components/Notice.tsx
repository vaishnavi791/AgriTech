import { Text, View } from 'react-native';

import { colors } from '@/theme/tokens';

interface NoticeProps {
  message: string;
  tone?: 'error' | 'success' | 'info';
}

export function Notice({ message, tone = 'error' }: NoticeProps) {
  const style =
    tone === 'error'
      ? { backgroundColor: colors.dangerBackground, textColor: colors.danger }
      : tone === 'success'
        ? { backgroundColor: colors.lightOlive, textColor: colors.darkOlive }
        : { backgroundColor: '#EEF0E8', textColor: colors.text };

  return (
    <View className="mb-4 rounded-xl px-4 py-3" style={{ backgroundColor: style.backgroundColor }}>
      <Text className="font-body text-sm leading-5" style={{ color: style.textColor }}>
        {message}
      </Text>
    </View>
  );
}
