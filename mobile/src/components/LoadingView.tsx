import { ActivityIndicator, Text, View } from 'react-native';

export function LoadingView({ label }: { label: string }) {
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-agri-background">
      <ActivityIndicator size="large" color="#65743A" />
      <Text className="text-sm text-agri-muted">{label}</Text>
    </View>
  );
}
