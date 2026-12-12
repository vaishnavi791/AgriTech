import type { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps extends PropsWithChildren {
  scroll?: boolean;
}

export function Screen({ children, scroll = true }: ScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow px-5 py-6"
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View className="flex-1 px-5 py-6">{children}</View>
      )}
    </SafeAreaView>
  );
}
