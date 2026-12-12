import { Text, View } from 'react-native';

interface ScreenHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function ScreenHeading({ title, subtitle, eyebrow }: ScreenHeadingProps) {
  return (
    <View className="mb-7 gap-2">
      {eyebrow ? (
        <Text className="font-body text-xs font-bold uppercase tracking-widest text-olive-primary">
          {eyebrow}
        </Text>
      ) : null}
      <Text className="font-heading text-3xl leading-10 text-ink">{title}</Text>
      {subtitle ? <Text className="font-body text-base leading-6 text-muted">{subtitle}</Text> : null}
    </View>
  );
}
