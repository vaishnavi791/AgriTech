import { Pressable, Text, View } from 'react-native';

interface FeatureCardProps {
  title: string;
  accessibilityLabel: string;
  onPress: () => void;
}

export function FeatureCard({ title, accessibilityLabel, onPress }: FeatureCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="min-h-[132px] w-[48%] justify-between rounded-2xl border border-line bg-white p-4 active:bg-olive-light"
      onPress={onPress}>
      <View className="h-8 w-8 rounded-xl bg-olive-light" />
      <View className="gap-2">
        <Text className="font-body text-base font-semibold leading-5 text-ink">{title}</Text>
        <Text className="font-body text-sm font-bold text-olive-primary">{'→'}</Text>
      </View>
    </Pressable>
  );
}
